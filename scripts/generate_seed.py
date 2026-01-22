import random
import textwrap
import uuid
from datetime import datetime


male_first_names = [
    "Kozgan",
    "Aman",
    "Bauyrzhan",
    "Daulet",
    "Ernar",
    "Galym",
    "Kairat",
    "Murat",
    "Nurlan",
    "Omir",
    "Ruslan",
    "Saken",
    "Talgat",
    "Yermek",
    "Zhanibek",
    "Azamat",
    "Berik",
    "Daniyar",
    "Erlan",
    "Ilyas",
    "Kanat",
    "Miras",
    "Nurbol",
    "Oraz",
    "Samat",
    "Temirlan",
    "Yerzhan",
    "Zhandos",
    "Adlet",
    "Baurzhan"
]

female_first_names = [
    "Aigul",
    "Aldara",
    "Gaukhar",
    "Dana",
    "Elena",
    "Gulnar",
    "Inkar",
    "Karina",
    "Lyailya",
    "Madina",
    "Nurgul",
    "Oksana",
    "Perizat",
    "Saida",
    "Tansholpan",
    "Zhanel",
    "Zhuldyz",
    "Aruzhan",
    "Aidana",
    "Zarina",
    "Kamila",
    "Asem",
    "Nuray",
    "Aigerim",
    "Saniya",
    "Venera"
]

last_names = [
    "Nurzhanov",
    "Abishev",
    "Akhmetov",
    "Bekenov",
    "Dauylbaev",
    "Esentayev",
    "Karashbayev",
    "Orazbayev",
    "Sagatov",
    "Talganov",
    "Urazayev",
    "Yersin",
    "Zhazayev",
    "Azamatov",
    "Beketov",
    "Gabbasov",
    "Iskakov",
    "Kairbekov"
]

about_fragments = [
    "Хранит записи о родных и войне на фронте.",
    "Разрабатывает железо и играет на домбре.",
    "Ведет блокчейн-проекты для фермеров.",
    "Занимается сохранением кистей и архивов.",
    "Пишет стихи и обучает детей семейным ценностям.",
    "Служил в казахской армии, сейчас работает в DevOps.",
    "Космонавт из будущего поколения рода.",
    "Специалист по генеалогии и умному поиску.",
    "Путешествует по степям и пишет научные отчеты.",
    "Занимается акушерством и предками.",
    "Собирает oral history и семейные архивы.",
    "Инвестор и наставник молодых инженеров.",
    "Хранитель кузнечного мастерства и ремесел.",
    "Мастер ткацкого дела и организатор форума.",
    "Программирует на Python и знает казахскую поэзию."
]

tag_names = [
    "devops",
    "ironman",
    "врач",
    "военный",
    "архив",
    "талант",
    "поэт",
    "техногик",
    "культура",
    "спорт",
    "учитель",
    "путешественник"
]


def random_name(sex):
    first = random.choice(male_first_names if sex == "M" else female_first_names)
    last = random.choice(last_names)
    return first, last


def create_person(entry_id, public_id, sex, father_id, generation):
    first, last = random_name(sex)
    birth_year = 1800 + generation * 24 + random.randint(-4, 4)
    about = random.choice(about_fragments)
    return {
        "id": entry_id,
        "public_id": public_id,
        "sex": sex,
        "father_id": father_id,
        "first_name": first,
        "last_name": last,
        "birth_year": birth_year,
        "about_short": about,
        "tags": random.sample(tag_names, k=random.randint(0, 3)),
        "generation": generation
    }


def build_tree():
    persons = []
    root_id = str(uuid.uuid4())
    persons.append(
        create_person(root_id, "KZG-0000", "M", None, 0)
    )

    current_branch = [persons[0]]

    for generation in range(1, 14):
        father = current_branch[-1]
        person_id = str(uuid.uuid4())
        person = create_person(person_id, f"KZG-{generation:04d}", "M", father["id"], generation)
        persons.append(person)
        current_branch.append(person)

    male_parents = [p for p in persons if p["sex"] == "M"]

    counter = 14
    while len(persons) < 100:
        father = random.choice(male_parents)
        sex = random.choice(["M", "F"])
        entry_id = str(uuid.uuid4())
        person = create_person(entry_id, f"KZG-{counter:04d}", sex, father["id"], father["generation"] + 1)
        counter += 1
        persons.append(person)
        if sex == "M":
            male_parents.append(person)

    return persons


def build_male_line(persons):
    father_lookup = {person["id"]: person["father_id"] for person in persons}
    depth_lookup = {}

    def chain(descendant_id):
        if descendant_id in depth_lookup:
            return depth_lookup[descendant_id]
        ancestor_id = descendant_id
        depth = 0
        result = []
        while ancestor_id:
            result.append((ancestor_id, depth))
            father_id = father_lookup.get(ancestor_id)
            ancestor_id = father_id
            depth += 1
        depth_lookup[descendant_id] = result
        return result

    records = []
    for person in persons:
        genealogy = chain(person["id"])
        for ancestor_id, depth in genealogy:
            records.append((ancestor_id, person["id"], depth))
    return records


def build_sql(persons, male_line):
    now_iso = datetime.utcnow().isoformat()
    tags_sql = "\n".join(
        [f"INSERT INTO tags (id, name) VALUES ('{uuid.uuid4()}', '{tag}');" for tag in tag_names]
    )

    person_values = []
    person_tags = []
    for idx, person in enumerate(persons, start=1):
        father_clause = f"'{person['father_id']}'" if person["father_id"] else "NULL"
        person_values.append(
            textwrap.dedent(
                f"""\
                ('{person['id']}', '{person['public_id']}', {father_clause}, '{person['sex']}', '{person['first_name']}', '{person['last_name']}', {person['birth_year']}, '{person['about_short']}', NOW())
                """
            ).strip()
        )
        for tag in person["tags"]:
            person_tags.append(f"('{uuid.uuid4()}', '{person['id']}', (SELECT id FROM tags WHERE name = '{tag}'))")

    persons_sql = ",\n".join(person_values)
    person_tags_sql = ",\n".join(person_tags)

    male_line_sql = ",\n".join(
        f"('{ancestor}', '{descendant}', {depth})" for ancestor, descendant, depth in male_line
    )

    threads_sql = textwrap.dedent(
        """
        INSERT INTO threads (id, title, category, created_by, created_at) VALUES
        ('a1111111-1111-1111-1111-111111111111', 'Как найти прадеда в архиве', 'форум', 'Aman', NOW()),
        ('a2222222-2222-2222-2222-222222222222', 'Обмен опытом в родственных поисках', 'форум', 'Gaukhar', NOW()),
        ('a3333333-3333-3333-3333-333333333333', 'Код проекта Kozgan.kz', 'техногики', 'Daulet', NOW());
        """
    )

    posts_sql = textwrap.dedent(
        """
        INSERT INTO posts (id, thread_id, author_id, body, created_at) VALUES
        ('b1111111-1111-1111-1111-111111111111', 'a1111111-1111-1111-1111-111111111111', '{0}', 'Нужна помощь с дедушкой Аманом', NOW()),
        ('b2222222-2222-2222-2222-222222222222', 'a2222222-2222-2222-2222-222222222222', '{1}', 'Вспоминаю ветку по матери', NOW()),
        ('b3333333-3333-3333-3333-333333333333', 'a3333333-3333-3333-3333-333333333333', '{2}', 'Нужно добавить уровень родства в дерево', NOW());
        """
    ).format(persons[10]["id"], persons[21]["id"], persons[5]["id"])

    users_sql = textwrap.dedent(
        """
        INSERT INTO users (id, phone_number, display_name, is_verified, created_at) VALUES
        ('c1111111-1111-1111-1111-111111111111', '+77001112233', 'Aman Bek', true, NOW()),
        ('c2222222-2222-2222-2222-222222222222', '+77002223344', 'Gaukhar Nur', true, NOW()),
        ('c3333333-3333-3333-3333-333333333333', '+77003334455', 'Daulet Saken', false, NOW());
        """
    )

    subscriptions_sql = textwrap.dedent(
        """
        INSERT INTO subscriptions (id, user_id, subscription_status, paid_until, provider, external_payment_id, created_at) VALUES
        ('d1111111-1111-1111-1111-111111111111', 'c1111111-1111-1111-1111-111111111111', 'active', NOW() + INTERVAL '30 days', 'Kaspi', 'kaspi-123', NOW()),
        ('d2222222-2222-2222-2222-222222222222', 'c2222222-2222-2222-2222-222222222222', 'active', NOW() + INTERVAL '7 days', 'CloudPayments', 'cp-456', NOW());
        """
    )

    return textwrap.dedent(
        f"""
        CREATE EXTENSION IF NOT EXISTS "pgcrypto";

        CREATE TABLE IF NOT EXISTS tags (
          id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
          name TEXT UNIQUE NOT NULL
        );

        CREATE TABLE IF NOT EXISTS persons (
          id UUID PRIMARY KEY,
          public_id TEXT UNIQUE NOT NULL,
          father_id UUID REFERENCES persons(id),
          sex CHAR(1) NOT NULL,
          first_name TEXT NOT NULL,
          last_name TEXT NOT NULL,
          birth_year INT NOT NULL,
          about_short TEXT,
          created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
        );

        CREATE INDEX IF NOT EXISTS idx_persons_father_id ON persons(father_id);

        CREATE TABLE IF NOT EXISTS person_tags (
          id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
          person_id UUID REFERENCES persons(id),
          tag_id UUID REFERENCES tags(id)
        );

        CREATE TABLE IF NOT EXISTS male_line_path (
          ancestor_id UUID NOT NULL,
          descendant_id UUID NOT NULL,
          depth INT NOT NULL,
          PRIMARY KEY (ancestor_id, descendant_id),
          FOREIGN KEY (ancestor_id) REFERENCES persons(id) ON DELETE CASCADE,
          FOREIGN KEY (descendant_id) REFERENCES persons(id) ON DELETE CASCADE
        );

        CREATE TABLE IF NOT EXISTS users (
          id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
          phone_number TEXT UNIQUE NOT NULL,
          display_name TEXT NOT NULL,
          is_verified BOOLEAN DEFAULT FALSE,
          refresh_token TEXT,
          created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS subscriptions (
          id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
          user_id UUID REFERENCES users(id),
          subscription_status TEXT NOT NULL,
          paid_until TIMESTAMPTZ,
          provider TEXT,
          external_payment_id TEXT,
          created_at TIMESTAMPTZ DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS threads (
          id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
          title TEXT NOT NULL,
          category TEXT NOT NULL,
          created_by TEXT NOT NULL,
          created_at TIMESTAMPTZ DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS posts (
          id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
          thread_id UUID REFERENCES threads(id) ON DELETE CASCADE,
          author_id UUID NOT NULL,
          body TEXT NOT NULL,
          created_at TIMESTAMPTZ DEFAULT NOW()
        );

        DELETE FROM person_tags;
        DELETE FROM male_line_path;
        DELETE FROM persons;
        DELETE FROM tags;

        {tags_sql}
        INSERT INTO persons (id, public_id, father_id, sex, first_name, last_name, birth_year, about_short, created_at) VALUES
        {persons_sql};

        INSERT INTO person_tags (id, person_id, tag_id) VALUES
        {person_tags_sql};

        INSERT INTO male_line_path (ancestor_id, descendant_id, depth) VALUES
        {male_line_sql};

        {users_sql}
        {subscriptions_sql}
        {threads_sql}
        {posts_sql}
        """
    )


def main():
    random.seed(42)
    persons = build_tree()
    male_line = build_male_line(persons)
    sql = build_sql(persons, male_line)
    with open("sql/init.sql", "w", encoding="utf-8") as fp:
        fp.write(sql)


if __name__ == "__main__":
    main()
