// JavaScript source code
var testimonials = [
    {
        id: 1,
        story: "Thanks for creating an algorithm that changed our lives! It was an easy decision for both of us.  We proudly let people know where we met... Thanks Match!",
        author: "Collin & Meredith"
    },
    {
        id: 2,
        story: "Our life together has been nothing short of spectacular and so fulfilling. All of this joy and happiness is due to a chance meeting on Match.",
        author: "Becky & Marshall"
    },
    {
        id: 3,
        story: "We love each other and are so thankful for Match.com and to God for allowing me another chance at love, and for this dream come true!",
        author: "Brandy & Lance"
    },
    {
        id: 4,
        story: "We often joke that we have the modern day, war-time love story. Patrick was stationed in Afghanistan working for the US Air Force, and I was living in Denton, Texas. Match was there to bridge the 7,800-mile gap.",
        author: "Patrick & Jackie<"
    },
    {
        id: 5,
        story: "A year ago I met one of my best friends. 3 Months ago I met the love of my life. A girl can’t really ask for much more.",
        author: "Patrick & Jackie"
    },
    {
        id: 6,
        story: "So one at time, four of us decided to try Match.com. I believe we all signed up for the three-month plan. Three out of the four of us got married this year and the other is planning an engagement real soon.",
        author: "Nicole & Michael, Dan & Kelly, Amy & Jeff, Marcella & Steve"
    },
    {
        id: 7,
        story: "I was clicking through several pictures and profiles, until I came across BrittanyPaige1. Her profile really caught my attention. So I decided to send her a wink*",
        author: "Brittany & Ryan"
    },
    {
        id: 8,
        story: "A journey that would have never happened if it weren’t for the people at Match.com!",
        author: "Brittany & Ryan"
    },
    {
        id: 9,
        story: "I knew he was a good man since he took me out for dinner on the night of the Super Bowl! Talk about a keeper.",
        author: "Emily & Peter"
    },
    {
        id: 10,
        story: "He liked that I winked at him and made the first move.  I liked how genuine he was, and how well traveled he was as well.  I could not have been able to tell that at a bar.  Meeting on Match was the perfect chance to get to know each other for who we were before we met up face to face. ",
        author: "Emily & Peter"
    },
    {
        id: 11,
        story: "I have truly met my soul mate, and after dating over 50 million men in New York, it was about time.  I have Match to thank!",
        author: "Emily & Peter"
    },
    {
        id: 12,
        story: "After about a month and a half of emails I asked her out and we went on our first date, then a second, then a third.  After a month of dating we were exclusive.  Another month and I told her I loved her.  She loved me back.  A few more months and I proposed.  She gave me a quick answer back.  She said yes.",
        author: "Mike & Sara"
    },
    {
        id: 13,
        story: "We are all so grateful for Match.com.  Without it we would have never met each other and found such happiness.  So there you have it.  Three sisters finding love on match.com and getting married in a 7 month period. How could we thank you all enough?",
        author: "Mike & Sara"
    },
    {
        id: 14,
        story: "If Match had not renewed my membership I would have not met the love of my life. I went on my first date with Tim on the very last day of my membership and instantly knew something was different about him than any other guys I had met or dated throughout my life.",
        author: "Kristen & Tim"
    },
    {
        id: 15,
        story: "I am now the happiest girl in the world thanks to Match.com and Tim. The best part is that it gets better every single day. I really feel that giving Match.com a second chance changed my life forever. I found the person I want to spend the rest of my life with and could not be any more satisfied.",
        author: "Kristin & Tim"
    },
    {
        id: 16,
        story: "Through email, we learned that we were from the same hometown, went to the same high school and church, had been at some of the same parties, but never met!",
        author: "Amanda & Eric"
    },
    {
        id: 17,
        story: "The strength of connection I felt with her from day-1 was (is) indescribable. But the pace our relationship has grown is evidence of how I feel. We're now engaged and will be married in a few short months. So thank you Match.com, for introducing me to Payal, and thereby the rest of my life.",
        author: "Nirav & Payal"
    },
    {
        id: 18,
        story: "My search radius didn't extend far enough to have her profile come up.  Luckily for me, her search radius was large enough and she was persistent. She sent me a wink and it took off from there.",
        author: "Stacie & Robert"
    },
    {
        id: 19,
        story: "From our first date we were fascinated with each other and sensed a great connection.  Our beliefs, careers, hobbies, family, and just about everything imaginable were the same.",
        author: "Stacie & Robert"
    },
    {
        id: 20,
        story: "She is my true love, my best friend, and now my life partner... all thanks to Match.com!",
        author: "Stacie & Robert"
    },
    {
        id: 21,
        story: "Met my wife on Match.com. We are pretty much opposites, on the outside, yet we complement each other so perfectly that we have an unbreakable bond.",
        author: "Gary & Julie"
    },
    {
        id: 22,
        story: "I am more in love with this individual than I ever thought I could be. She inspires me to love exactly the way I always knew I could and wanted to love someone. She has the most beautiful heart and soul I have ever come across.",
        author: "Rodd & Sloane"
    },
    {
        id: 23,
        story: "Knowing from my profile that I loved New Orleans, he offered to fly us over for dinner and an evening in the French Quarter.  At the last second before he flew back, I made a decision and kissed him.  According to him, this is what convinced him to keep pursuing me.",
        author: "Jenny & Bryan"
    },
    {
        id: 24,
        story: "Right before Dan winked at me I was so discouraged and ready to give up. But then on a Sunday afternoon I came home and checked my email and there he was. A wink from dannyl75.  On our first date we instantly clicked.",
        author: "Dan & Erika"
    },
    {
        id: 25,
        story: "I decided to get on Match.com because it was offering a free 3 day trial. Of all the emails I received in my inbox, only Geoff stood out to me.",
        author: "Amanda & Geoff"
    },
    {
        id: 26,
        story: "He is a true gentleman and we complement each other perfectly. I had emailed my close friends and family the first week that we met and said, 'Mark my words, I am going to marry him.' And here we are today, happily married! We truly believe we'd have never met if it had not been for Match.",
        author: "Amanda & Geoff"
    },
    {
        id: 27,
        story: "Beecher signed up for match.com on Sunday Nov.29, I signed up on Monday Nov.30th. He showed up on my daily 5 on Tuesday December 1st. Friday Dec. 18th he emailed me... 3 times within an hour.  As soon as I heard his voice I felt a spark!",
        author: "Shannon & Beecher"
    },
    {
        id: 28,
        story: "Poking around on Match.com as a first-time visitor out of curiosity, I immediately saw a picture of Domenick...a handsome guy, with thumbs-up, and personality oozing thru the pixels onto my laptop screen. I clicked on the link, and I read a bio that stole my heart right away.",
        author: "Noelle & Domenick"
    },
    {
        id: 29,
        story: "And even though we could have run into each other at our local dry cleaner or grocery store, we did not. We met right here on Match.com, and it is something that we are both thankful for every day.",
        author: "Noelle & Domenick"
    },
    {
        id: 30,
        story: "We set up a date for the very next day at a local coffee house. To this day, having coffee together is still our favorite thing to do.",
        author: "Noelle & Domenick"
    }

]

$jq(function () {

    var source = $jq("#testimonialTpl").html();
    var item = Math.floor(Math.random() * 29)+1
    var data = testimonials[item]
    var template = Handlebars.compile(source);
    /*
        $jq.each(testimonials, function (item) {
            console.log('item id', item.id)
            console.log('item story', item.story)
            console.log('item author', item.author)
        })
    */
    $jq('#testimonials').append(template(data))

})