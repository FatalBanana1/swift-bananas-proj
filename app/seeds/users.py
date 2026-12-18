from app.models import db, User
from faker import Faker
from random import choice

faker = Faker()


# Adds a demo user, you can add other users here if you want
def seed_users():
    pics = [
        "https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/1.png",
        "https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/11.png",
        "https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/2.png",
        "https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/4.png",
        "https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/5.png",
        "https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/6.png",
        "https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/7.png",
        "https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/adele.png",
        "https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/beckham.png",
        "https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/bensavage1.png",
        "https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/bradpitt.png",
        "https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/brunomars.png",
        "https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/cardib.png",
        "https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/chrisrock.png",
        "https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/demilovato.png",
        "https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/dom.png",
        "https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/gates.png",
        "https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/hanks.png",
        "https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/hermoine.png",
        "https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/jackson.png",
        "https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/jayz.png",
        "https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/jeffbezos.png",
        "https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/karliekloss.png",
        "https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/kekepalmer.png",
        "https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/kellyrowland.png",
        "https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/kiernanshipka.png",
        "https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/kobe.png",
        "https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/lindsaylohan.png",
        "https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/louisck.png",
        "https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/oprah-1.png",
        "https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/postmalone.png",
        "https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/potter.png",
        "https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/rock.png",
        "https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/selena.png",
        "https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/sheeran.png",
        "https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/tomholland.png",
        "https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/willsmith.png",
        "https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/8.png",
        "https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/demo.png",
        "https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/fatalbanana.png",
        "https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/residentevil.png",
        "https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/choco.png",
    ]
    for index in range(1, 81):
        temp = User(
            first_name=faker.first_name(),
            last_name=faker.last_name(),
            username=f"{faker.first_name()[:20]}_{index}",
            email=f"demo{index}@example.test",
            password="password",
            avatar=choice(pics),
            about=faker.text(max_nb_chars=100),
            status=faker.word(ext_word_list=["Out of Office", "Online", "Offline"]),
        )
        db.session.add(temp)

    u1 = User(
        username="fatalbanana",
        first_name="tony",
        last_name="stark",
        email="123",
        password="111",
        avatar="https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/tonystark.png",
        about=faker.text(max_nb_chars=100),
        status=faker.word(ext_word_list=["Out of Office", "Online", "Offline"]),
    )
    u2 = User(
        username="thorandlightning",
        email="hammertime@gmail.com",
        first_name="thor",
        last_name="odinson",
        password="password22",
        avatar="https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/thor.png",
        about=faker.text(max_nb_chars=100),
        status=faker.word(ext_word_list=["Out of Office", "Online", "Offline"]),
    )
    u3 = User(
        username="langsanity",
        email="scotty2hottie@gmail.com",
        first_name="scott",
        last_name="lang",
        avatar="https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/antman.png",
        password="password22",
        about=faker.text(max_nb_chars=100),
        status=faker.word(ext_word_list=["Out of Office", "Online", "Offline"]),
    )
    u4 = User(
        username="firedup",
        email="greenisbad@gmail.com",
        first_name="bruce",
        last_name="banner",
        password="password22",
        avatar="https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/brucebanner.png",
        about=faker.text(max_nb_chars=100),
        status=faker.word(ext_word_list=["Out of Office", "Online", "Offline"]),
    )
    u5 = User(
        email="jimjam@gmail.com",
        username="jimothy",
        first_name="jim",
        last_name="halpert",
        password="password2",
        avatar="https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/jimjam.png",
        about=faker.text(max_nb_chars=100),
        status=faker.word(ext_word_list=["Out of Office", "Online", "Offline"]),
    )
    u6 = User(
        email="dwigt@gmail.com",
        username="dwigt",
        first_name="dwight",
        last_name="schrute",
        password="password222",
        avatar="https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/dwight.png",
        about=faker.text(max_nb_chars=100),
        status=faker.word(ext_word_list=["Out of Office", "Online", "Offline"]),
    )
    u7 = User(
        email="fireguy@gmail.com",
        username="thefireguy",
        password="password2",
        first_name="ryan",
        last_name="howard",
        avatar="https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/fireguy.png",
        about=faker.text(max_nb_chars=100),
        status=faker.word(ext_word_list=["Out of Office", "Online", "Offline"]),
    )
    u8 = User(
        email="bestboss@gmail.com",
        username="agentscarn",
        first_name="michael",
        last_name="scott",
        password="password2",
        avatar="https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/mscott.png",
        about=faker.text(max_nb_chars=100),
        status=faker.word(ext_word_list=["Out of Office", "Online", "Offline"]),
    )
    u9 = User(
        email="obiwan@gmail.com",
        username="WanAndOnly",
        password="password",
        first_name="obi",
        last_name="wan",
        avatar="https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/obiwan.png",
        about=faker.text(max_nb_chars=100),
        status=faker.word(ext_word_list=["Out of Office", "Online", "Offline"]),
    )
    u10 = User(
        email="anakin@gmail.com",
        username="chosenone",
        first_name="anakin",
        last_name="skywalker",
        password="password",
        avatar="https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/anakin.png",
        about=faker.text(max_nb_chars=100),
        status=faker.word(ext_word_list=["Out of Office", "Online", "Offline"]),
    )
    u11 = User(
        email="supa@gmail.com",
        username="supadupa",
        password="password4",
        first_name="clark",
        last_name="kent",
        avatar="https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/supaman.png",
        about=faker.text(max_nb_chars=100),
        status=faker.word(ext_word_list=["Out of Office", "Online", "Offline"]),
    )
    u12 = User(
        email="darkknight@gmail.com",
        username="geniusinabottle",
        password="password4",
        first_name="bruce",
        last_name="wayne",
        avatar="https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/batman.png",
        about=faker.text(max_nb_chars=100),
        status=faker.word(ext_word_list=["Out of Office", "Online", "Offline"]),
    )
    u13 = User(
        email="theoneandonly@gmail.com",
        username="beckywiththegoodhair",
        password="password4",
        first_name="Becky",
        last_name="G",
        avatar="https://wr-test-bucket-1.s3.amazonaws.com/user+seeds/beckyg.png",
        about="Hide your husband, hide your kids, I got the good hair, if that doesnt sit right with you, too bad...",
        status=faker.word(ext_word_list=["Out of Office", "Online", "Offline"]),
    )

    db.session.add_all([u1, u2, u3, u4, u5, u6, u7, u8, u9, u10, u11, u12, u13])
