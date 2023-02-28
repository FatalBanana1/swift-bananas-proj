from app.models import db, User, environment, SCHEMA
from faker import Faker
from random import choice

faker = Faker()


# Adds a demo user, you can add other users here if you want
def seed_users():
    pics = [
        "https://pyxis.nymag.com/v1/imgs/e0a/79c/5671d6e6089515f706e9b2288d41d9e824-you-people.2x.rsocial.w600.jpg",
        "https://hips.hearstapps.com/hmg-prod.s3.amazonaws.com/images/actor-will-smith-arrives-at-the-los-angeles-world-premiere-news-photo-465783654-1565089503.jpg",
        "https://zanderm.com/wp-content/uploads/2016/09/Fwd-1zan0-Famous-People-With-Vitiligo-sal-jxtgroup.com-JXT-Group-Mail.png",
        "https://www.discoverwalks.com/blog/wp-content/uploads/2022/01/776px-tom_hanks_tiff_2019.jpg",
        "https://people.com/thmb/w0KomSJmqc7XqlwbbsOkD7xKrFw=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc():focal(999x0:1001x2)/daniel-radcliffe1-a80672060fc14e188e89f9c1a60bfeea.jpg",
        "https://www.who.com.au/media/30290/gettyimages-1125335767.jpg",
        "https://netstorage-briefly.akamaized.net/images/1ba932325b69b595.jpg?imwidth=900",
        "https://blog.ongig.com/wp-content/uploads/2020/06/Tom_Holland_by_Gage_Skidmore.jpg",
        "https://media.cnn.com/api/v1/images/stellar/prod/140110093710-louis-ck-0110.jpg?q=w_3000,h_2282,x_0,y_0,c_fill/w_1280",
        "https://i.iheart.com/v3/re/new_assets/62169ce9e23615b559ea3cd3?ops=contain(1480,0)",
        "https://cdn.ebaumsworld.com/mediaFiles/picture/604025/86918033.jpg",
        "https://www.wonderwall.com/wp-content/uploads/sites/2/2021/09/shutterstock_editorial_12241104ao.jpg?h=800",
        "https://d3itoy3ehuwt5n.cloudfront.net/wp-content/uploads/2014/07/bill-gates.jpg?w=225",
        "https://images.prestigeonline.com/wp-content/uploads/sites/8/2022/12/06162509/famous-people-celebrities-david-beckham-born-year-of-the-rabbit.jpeg",
        "https://hips.hearstapps.com/hmg-prod/images/michelle-obama-gettyimages-85246899.jpg",
        "https://www.hoodmwr.com/wp-content/uploads/2022/09/Rihanna-The-Diamond-of-the-Music-Industry..jpg",
        "https://media.glamourmagazine.co.uk/photos/628f4392a03656b26da0bc7e/3:4/w_1440,h_1920,c_limit/ANNE%20HATHAWAY%20260522%20default2GettyImages-1398271172.jpg",
        "https://aldianews.com/sites/default/files/articles/penelopealdianews.jpg",
        "https://wl-brightside.cf.tsp.li/resize/728x/jpg/c3e/9b8/e040ff55b1ae6412e3ec823e9c.jpg",
        "https://images.saymedia-content.com/.image/t_share/MTc2MjkzODU3NDk0NDQzMTgx/the-best-african-american-actors-in-hollywood.jpg",
        "https://stylesatlife.com/wp-content/uploads/2021/11/Chris-Hemsworth.jpg.webp",
        "https://i.pinimg.com/474x/26/b5/2b/26b52b55dcdb93ed68f34f82976f4237--he-is-lol.jpg",
        "https://stylecaster.com/wp-content/uploads/2020/12/Drake.jpg?w=503",
        "https://assets.heart.co.uk/2013/06/henry-cavill-bafta-film-awards-2013-red-carpet-arrivals--1360533931-view-1.jpg",
        "https://assets.heart.co.uk/2011/46/sexiest-men-alive-20112-1321459811-view-0.jpg",
        "https://stylecaster.com/wp-content/uploads/2020/12/Jason-Momoa.jpg?w=505",
        "https://www.toptrendsguide.com/wp-content/uploads/2021/06/Tom-Hardy.jpg",
        "https://wl-brightside.cf.tsp.li/resize/728x/jpg/2b1/8ea/c0881059d98d4feaa401082f58.jpg",
        "https://stylesatlife.com/wp-content/uploads/2021/11/Ryan-Gosling.jpg.webp",
        "https://wl-brightside.cf.tsp.li/resize/728x/jpg/6e5/5e8/b4debd52da8dd3c0bc2d383507.jpg",
        "https://www.dapperconfidential.com/wp-content/uploads/2018/04/justin_timberlake-e1564765415985.jpg.webp",
        "https://netstorage-tuko.akamaized.net/images/6fc1c68b467ec3f5.jpg?imwidth=900",
        "https://i0.wp.com/www.wonderslist.com/wp-content/uploads/2018/08/Kiara-Advani-hot-bollywood-actresses.webp?resize=662%2C828&ssl=1",
        "https://stylesatlife.com/wp-content/uploads/2021/03/Famous-Bollywood-Actor-Anil-Kapoor.jpg",
        "https://media5.bollywoodhungama.in/wp-content/uploads/2022/01/Farhan-Akhtar.jpg",
        "https://stylesatlife.com/wp-content/uploads/2021/03/Famous-Bollywood-Actor-Akshay-Kumar.jpg",
        "https://stylesatlife.com/wp-content/uploads/2021/03/Famous-Bollywood-Actor-Actor-Ajay-Devgan.jpg.webp",
        "https://stylesatlife.com/wp-content/uploads/2021/03/Famous-Bollywood-Actor-Abhishek-Bachchan.jpg.webp",
    ]
    opt = list(range(999))
    for _ in range(80):
        temp = User(
            first_name=faker.first_name(),
            last_name=faker.last_name(),
            username=f"{faker.text(max_nb_chars=10)[:-1]}{choice(opt)}",
            email=f"{faker.text(max_nb_chars=6)}{choice(opt)}@{faker.text(max_nb_chars=5)}com",
            password="password",
            avatar=choice(pics),
            about=faker.text(max_nb_chars=100),
            status=faker.word(ext_word_list=["Out of Office", "Online", "Offline"]),
        )
        db.session.add(temp)
    db.session.commit

    u1 = User(
        username="starkski",
        first_name="tony",
        last_name="stark",
        email="ironftw@gmail.com",
        password="password321",
        avatar="https://media1.popsugar-assets.com/files/thumbor/ZCWD9YXxqYzk9riO2WR2OrxzWUw/721x0:1801x1080/fit-in/2048xorig/filters:format_auto-!!-:strip_icc-!!-/2019/07/01/098/n/46207611/5d2cc4f65d1ab1d1992803.52716266_/i/Why-Tony-Stark-Best-Marvel-Character.jpg",
        about=faker.text(max_nb_chars=100),
        status=faker.word(ext_word_list=["Out of Office", "Online", "Offline"]),
    )
    u2 = User(
        username="thorandlightning",
        email="hammertime@gmail.com",
        first_name="thor",
        last_name="odinson",
        password="password22",
        avatar="https://www.indiewire.com/wp-content/uploads/2019/04/D5Up3sIW0AEMM3R.jpg",
        about=faker.text(max_nb_chars=100),
        status=faker.word(ext_word_list=["Out of Office", "Online", "Offline"]),
    )
    u3 = User(
        username="langsanity",
        email="scotty2hottie@gmail.com",
        first_name="scott",
        last_name="lang",
        avatar="https://pbs.twimg.com/profile_images/1491247339138596864/tbl14IRD_400x400.jpg",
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
        avatar="https://www.pinkvilla.com/imageresize/avengers-endgame-star-mark-ruffalo-celebrates-bruce-banners-50th-birthday-with-an-endearing-post.jpg?width=752&t=pvorg",
        about=faker.text(max_nb_chars=100),
        status=faker.word(ext_word_list=["Out of Office", "Online", "Offline"]),
    )
    u5 = User(
        email="jimjam@gmail.com",
        username="jimothy",
        first_name="jim",
        last_name="halpert",
        password="password2",
        avatar="https://www.denofgeek.com/wp-content/uploads/2021/10/Jim-The-Office-John-Krasinski.jpg?resize=768%2C432",
        about=faker.text(max_nb_chars=100),
        status=faker.word(ext_word_list=["Out of Office", "Online", "Offline"]),
    )
    u6 = User(
        email="dwigt@gmail.com",
        username="dwigt",
        first_name="dwight",
        last_name="schrute",
        password="password2",
        avatar="https://i.pinimg.com/originals/82/52/94/825294e09c5e6eed6fcaa5354f47c2a8.jpg",
        about=faker.text(max_nb_chars=100),
        status=faker.word(ext_word_list=["Out of Office", "Online", "Offline"]),
    )
    u7 = User(
        email="fireguy@gmail.com",
        username="thefireguy",
        password="password2",
        first_name="ryan",
        last_name="howard",
        avatar="https://cdn.mos.cms.futurecdn.net/4MwySDFfBLtYvJTk4VZkVh.jpg",
        about=faker.text(max_nb_chars=100),
        status=faker.word(ext_word_list=["Out of Office", "Online", "Offline"]),
    )
    u8 = User(
        email="bestboss@gmail.com",
        username="agentscarn",
        first_name="michael",
        last_name="scott",
        password="password2",
        avatar="https://www.looper.com/img/gallery/the-offices-michael-scott-was-almost-a-murderer/intro-1591207215.jpg",
        about=faker.text(max_nb_chars=100),
        status=faker.word(ext_word_list=["Out of Office", "Online", "Offline"]),
    )
    u9 = User(
        email="obiwan@gmail.com",
        username="WanAndOnly",
        password="password",
        first_name="obi",
        last_name="wan",
        avatar="https://i.guim.co.uk/img/media/8a36c17d2c101a4b6bf2c2ead340c3c703784be0/0_1425_2216_1330/master/2216.jpg?width=1200&height=900&quality=85&auto=format&fit=crop&s=571ac94d27bbfeb1476227c3d2c7fea9",
        about=faker.text(max_nb_chars=100),
        status=faker.word(ext_word_list=["Out of Office", "Online", "Offline"]),
    )
    u10 = User(
        email="anakin@gmail.com",
        username="chosenone",
        first_name="anakin",
        last_name="skywalker",
        password="password",
        avatar="https://thenerdstash.com/wp-content/uploads/2021/10/Hayden-Christensen-Anakin-Skywalker.jpg",
        about=faker.text(max_nb_chars=100),
        status=faker.word(ext_word_list=["Out of Office", "Online", "Offline"]),
    )
    u11 = User(
        email="supa@gmail.com",
        username="supadupa",
        password="password4",
        first_name="clark",
        last_name="kent",
        avatar="https://e00-marca.uecdn.es/assets/multimedia/imagenes/2022/10/20/16662224157675.jpg",
        about=faker.text(max_nb_chars=100),
        status=faker.word(ext_word_list=["Out of Office", "Online", "Offline"]),
    )
    u12 = User(
        email="darkknight@gmail.com",
        username="geniusinabottle",
        password="password4",
        first_name="bruce",
        last_name="wayne",
        avatar="https://image.cnbcfm.com/api/v1/image/105814861-1553608877209ben-affleck-batman-1.jpg?v=1553609938&w=929&h=523&vtcrop=y",
        about=faker.text(max_nb_chars=100),
        status=faker.word(ext_word_list=["Out of Office", "Online", "Offline"]),
    )
    u13 = User(
        email="theoneandonly@gmail.com",
        username="beckywiththegoodhair",
        password="password4",
        first_name="Becky",
        last_name="G",
        avatar="https://helios-i.mashable.com/imagery/articles/04RrXFYlXWY779xsWGYc53Y/images-1.fill.size_2000x1330.v1619017134.jpg",
        about="Hide your husband, hide your kids, I got the good hair, if that doesnt sit right with you, too bad...",
        status=faker.word(ext_word_list=["Out of Office", "Online", "Offline"]),
    )

    db.session.add_all([u1, u2, u3, u4, u5, u6, u7, u8, u9, u10, u11, u12, u13])
    db.session.commit()


# Uses a raw SQL query to TRUNCATE or DELETE the users table. SQLAlchemy doesn't
# have a built in function to do this. With postgres in production TRUNCATE
# removes all the data from the table, and RESET IDENTITY resets the auto
# incrementing primary key, CASCADE deletes any dependent entities.  With
# sqlite3 in development you need to instead use DELETE to remove all data and
# it will reset the primary keys for you as well.
def undo_users():
    if environment == "production":
        db.session.execute(
            f"TRUNCATE table {SCHEMA}.users_table RESTART IDENTITY CASCADE;"
        )
    else:
        db.session.execute("DELETE FROM users_table")

    db.session.commit()
