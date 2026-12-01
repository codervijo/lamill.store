/**
 * v2.B — everyday + seasonal coloring collections (non-Bible).
 * One indexable hub per search intent at /kids/<hub>/, one detail page per
 * design at /kids/<hub>/<slug>/. Artwork: imagemill (projects/lamill.store),
 * exported to public/printables/<stem>.{webp,png}; PDFs from
 * scripts/printable_pdfs.py. Print-all sets: src/data/print-sets.json (key = hub).
 * Search evidence + target keyword per hub: docs/growth.md (2026-11-08).
 */

export type Level = "easy" | "medium" | "detailed";

export const LEVELS: Record<Level, { label: string; ages: string }> = {
  easy: { label: "Easy", ages: "ages 3–5" },
  medium: { label: "Medium", ages: "ages 5–8" },
  detailed: { label: "Detailed", ages: "ages 8+" },
};

export type Design = {
  slug: string; // detail page /kids/<hub>/<slug>/
  stem: string; // public/printables/<stem>.{webp,png,pdf}
  title: string; // short name, e.g. "Sleepy Puppy"
  level: Level;
  alt: string; // what the picture shows
  home?: string; // v3.B: id of the collection whose page hosts this design (shown here as a card, no second page)
};

export type ThemeCollection = {
  id: string;
  hub: string; // URL segment, e.g. "dog-coloring-pages"
  keyword: string; // primary target query
  h1: string;
  metaTitle: string;
  description: string;
  nav: string; // short name for /kids/ and related links
  intro: string; // direct answer, 2–4 sentences
  sections: { heading: string; body: string }[];
  faq: { q: string; a: string }[];
  related: string[]; // other theme collection ids
  extraLinks?: { href: string; label: string; note: string }[];
  designs: Design[];
};

export const themeCollections: ThemeCollection[] = [
  {
    id: "thanksgiving",
    hub: "thanksgiving-coloring-pages",
    keyword: "thanksgiving coloring pages",
    h1: "Thanksgiving Coloring Pages",
    metaTitle: "Thanksgiving Coloring Pages for Kids — Free Printable PDFs",
    description: "Free printable Thanksgiving coloring pages for kids: a turkey, pumpkin pie, a cornucopia, a scarecrow, a thankful tree and a harvest table. Print one or all.",
    nav: "Thanksgiving",
    intro:
      "Seven free Thanksgiving coloring pages, from a big friendly turkey for preschoolers to a full harvest table for older kids, plus a thankful tree with blank leaves to write on. Every page prints on one US Letter sheet, and one PDF holds the whole set, handy for the kids’ table. No sign-up, no email.",
    sections: [
      {
        heading: "Something for every age at the table",
        body:
          "The turkey and the pumpkin pie are single, chunky shapes for the youngest guests. The cornucopia, the scarecrow with its crow and the thankful tree give five- to eight-year-olds more to fill. The harvest table and the autumn farm, with its barn, wagon and pumpkin patch, are detailed scenes that keep older kids busy while dinner cooks.",
      },
      {
        heading: "Use the thankful tree as a family activity",
        body:
          "The thankful tree has large empty leaves. Before or after the meal, ask each person to write or draw one thing they are thankful for in a leaf, then color the rest. Younger children can draw a picture and have a grown-up write the word. Hang it up and you have a keepsake from the day.",
      },
    ],
    faq: [
      { q: "Are these Thanksgiving coloring pages free?", a: "Yes. Every page and the full-set PDF download directly, with no account and no email address." },
      { q: "How do I print enough for the kids’ table?", a: "Download the full-set PDF and print as many copies as you need, or open one picture and set the number of copies in your print dialog." },
      { q: "What is the thankful tree page for?", a: "Its leaves are left blank so children can write or draw what they are thankful for, then color the tree." },
    ],
    related: ["winter", "christmas"],
    designs: [
      { slug: "turkey", stem: "thanksgiving-turkey", title: "Happy Turkey", level: "easy", alt: "Smiling turkey with big round tail feathers" },
      { slug: "pumpkin-pie", stem: "thanksgiving-pumpkin-pie", title: "Pumpkin Pie", level: "easy", alt: "Pumpkin pie topped with whipped cream on a plate" },
      { slug: "cornucopia", stem: "thanksgiving-cornucopia", title: "Cornucopia", level: "medium", alt: "Cornucopia overflowing with pumpkins, apples, corn, squash and grapes" },
      { slug: "scarecrow", stem: "thanksgiving-scarecrow", title: "Scarecrow and Crow", level: "medium", alt: "Friendly scarecrow in a straw hat with a crow, standing among pumpkins" },
      { slug: "thankful-tree", stem: "thanksgiving-thankful-tree", title: "Thankful Tree", level: "medium", alt: "Tree with large blank leaves to write or draw in" },
      { slug: "harvest-table", stem: "thanksgiving-harvest-table", title: "Harvest Dinner Table", level: "detailed", alt: "Long dinner table with a roast turkey, pies, pumpkins and candles" },
      { slug: "fall-farm", stem: "thanksgiving-fall-farm", title: "Autumn Farm", level: "detailed", alt: "Autumn farm with a barn, hay bales, a wagon, a pumpkin patch and a turkey" },
    ],
  },
  {
    id: "christmas",
    hub: "christmas-coloring-pages",
    keyword: "cute christmas coloring pages",
    h1: "Cute Christmas Coloring Pages",
    metaTitle: "Cute Christmas Coloring Pages — Free Printable PDFs",
    description: "Free printable Christmas coloring pages for kids: a snowman, a reindeer, a gingerbread house, Santa’s sleigh and more. Easy to detailed, one PDF for all.",
    nav: "Christmas",
    intro:
      "Seven free Christmas coloring pages, from a big-shaped snowman a preschooler can handle to a busy village street for older kids. Every page prints on one US Letter sheet, and one PDF holds the whole set if you want a stack ready for the holidays. No sign-up, no email.",
    sections: [
      {
        heading: "Pick by how much detail your child enjoys",
        body:
          "The snowman, the Christmas tree with presents and the cookies for Santa have thick lines and large spaces, which suits crayons and small hands. The reindeer and the gingerbread house add a few more shapes to fill. Santa’s sleigh over the rooftops and the Christmas village are full scenes with windows, wreaths and snow, so they keep an eight- or nine-year-old busy for a while.",
      },
      {
        heading: "Ideas for using them",
        body:
          "Colored pages make simple gift tags and cards: print the snowman or the tree, color it, cut it out and fold it. The cookies-for-Santa page is a natural one for Christmas Eve. If you print the full set, the detailed pages work well for a long afternoon or a car ride with a clipboard.",
      },
    ],
    faq: [
      { q: "Are these Christmas coloring pages free?", a: "Yes. Every page and the all-in-one PDF download directly, with no account and no email address." },
      { q: "Do you have Christmas coloring pages about the nativity?", a: "Yes. The Christmas story from the Bible, from the angel visiting Mary to the wise men, is a separate set of six pages on our Christmas Bible coloring pages." },
      { q: "Can I print them all at once?", a: "Download the full-set PDF near the top of this page. It has every design in order from easy to detailed, one picture per US Letter page." },
    ],
    related: ["winter", "dog"],
    extraLinks: [
      { href: "/kids/bible-coloring-pages/christmas/", label: "Christmas Bible coloring pages", note: "the nativity story in six pages" },
    ],
    designs: [
      { slug: "snowman", stem: "christmas-snowman", title: "Snowman with a Candy Cane", level: "easy", alt: "Smiling snowman with a scarf, top hat and candy cane" },
      { slug: "tree-and-presents", stem: "christmas-tree-and-presents", title: "Christmas Tree and Presents", level: "easy", alt: "Christmas tree with a star, ornaments and wrapped presents" },
      { slug: "cookies-for-santa", stem: "christmas-cookies-for-santa", title: "Cookies for Santa", level: "easy", alt: "Plate of star and gingerbread cookies with a glass of milk" },
      { slug: "reindeer-with-bells", stem: "christmas-reindeer-with-bells", title: "Reindeer with Jingle Bells", level: "medium", alt: "Young reindeer with a jingle-bell collar standing in the snow" },
      { slug: "gingerbread-house", stem: "christmas-gingerbread-house", title: "Gingerbread House", level: "medium", alt: "Gingerbread house with candy decorations and two gingerbread people" },
      { slug: "santa-sleigh", stem: "christmas-santa-sleigh", title: "Santa’s Sleigh over the Rooftops", level: "detailed", alt: "Santa’s sleigh and reindeer flying over snowy rooftops under a full moon" },
      { slug: "christmas-village", stem: "christmas-christmas-village", title: "Christmas Village Street", level: "detailed", alt: "Snowy village street with decorated houses and children carrying presents" },
    ],
  },
  {
    id: "winter",
    hub: "winter-coloring-pages",
    keyword: "winter coloring pages",
    h1: "Winter Coloring Pages",
    metaTitle: "Winter Coloring Pages for Kids — Free Printable PDFs",
    description: "Free winter coloring pages for kids: a penguin, polar bears, sledding, ice skating, hot cocoa and a snowy cabin. Easy to detailed, print one or all.",
    nav: "Winter",
    intro:
      "Seven free winter coloring pages for the cold months, none of them tied to a holiday, so they work from the first snow until spring. They run from a penguin on an ice block for toddlers to a frozen pond full of skaters for older kids. Each prints on one US Letter page; the full set is one PDF.",
    sections: [
      {
        heading: "From simple to detailed",
        body:
          "The mittens and hat and the penguin are the simplest: one big subject, thick outlines. The polar bear and cub, the sledding kids and the mug of hot cocoa add a background to color. The ice-skating pond and the log cabin in the snowy woods are full scenes with trees, animals and small details.",
      },
      {
        heading: "Snow-day and indoor-recess ideas",
        body:
          "Winter pages are handy on days nobody can go outside. Pair the hot-cocoa page with real cocoa, or the polar bears and penguin with a library book about animals in cold places. White crayon doesn’t show on white paper, so suggest light blue or gray for snow and ice.",
      },
    ],
    faq: [
      { q: "Are these winter coloring pages free?", a: "Yes. Each page and the full-set PDF download directly, with no sign-up." },
      { q: "Are these the same as your Christmas pages?", a: "No. These are general winter scenes with nothing Christmas-specific. Christmas pictures such as Santa’s sleigh and a gingerbread house are on our Christmas coloring pages." },
      { q: "What should my child use to color snow?", a: "Leave it white, or shade it lightly with light blue or gray so it stands out from the paper." },
    ],
    related: ["penguin", "polar-bear", "mitten", "cocoa", "christmas"],
    designs: [
      { slug: "mittens-and-hat", stem: "winter-mittens-and-hat", title: "Mittens and a Pom-Pom Hat", level: "easy", alt: "Pair of mittens and a knitted pom-pom hat with snowflakes" },
      { slug: "penguin-on-ice", stem: "winter-penguin-on-ice", title: "Penguin on the Ice", level: "easy", alt: "Happy penguin in a striped scarf standing on a block of ice" },
      { slug: "polar-bear-and-cub", stem: "winter-polar-bear-and-cub", title: "Polar Bear and Cub", level: "medium", alt: "Polar bear mother and cub with icebergs behind them" },
      { slug: "kids-sledding", stem: "winter-kids-sledding", title: "Sledding Down the Hill", level: "medium", alt: "Two children in hats riding a sled down a snowy hill" },
      { slug: "hot-cocoa", stem: "winter-hot-cocoa", title: "Hot Cocoa by the Window", level: "medium", alt: "Mug of hot cocoa with marshmallows and cookies by a frosty window" },
      { slug: "ice-skating-pond", stem: "winter-ice-skating-pond", title: "Ice Skating on the Pond", level: "detailed", alt: "Children ice skating on a frozen pond with snowy trees and a bench" },
      { slug: "cabin-in-the-snow", stem: "winter-cabin-in-the-snow", title: "Cabin in the Snowy Woods", level: "detailed", alt: "Log cabin with a smoking chimney in snowy woods with a deer and a rabbit" },
    ],
  },
  {
    id: "mitten",
    hub: "mitten-coloring-pages",
    keyword: "mitten coloring pages",
    h1: "Mitten Coloring Pages",
    metaTitle: "Mitten Coloring Pages & Mitten Templates — 27 Free PDFs",
    description: "27 free mitten coloring pages and mitten templates for kids: a blank mitten to design, hearts, stars and stripes, a kitten in a mitten, Nordic patterns and winter scenes.",
    nav: "Mittens",
    intro:
      "27 free mitten coloring pages, including blank mitten templates that children decorate themselves. They run from one big mitten with a heart or a star for toddlers to Nordic-pattern mittens and a mitten mandala for older kids, with kittens, bunnies and puppies in between. Every page prints on one US Letter sheet, and the whole set is one PDF. No sign-up, no email.",
    sections: [
      {
        heading: "Mitten templates to design yourself",
        body:
          "The blank mitten template is one large mitten outline with nothing inside, and the big mitten has only a snowflake in the middle. Children draw their own pattern first, stripes, dots, hearts or their name, then color it in. Print two and they have a matching pair; cut them out and string them together for a window or a classroom wall. Teachers use the blank template for a winter art lesson on patterns.",
      },
      {
        heading: "Easy mittens for toddlers",
        body:
          "The easy section is one or two large mittens with thick outlines: a mitten with a heart, with a star, with a smiling face, striped mittens and polka-dot mittens. Simple shapes like these are good practice for staying inside the lines and for learning colors: ask for a red heart, a yellow star or stripes in two colors.",
      },
      {
        heading: "Animals and winter fun",
        body:
          "The medium pages add a story: a kitten asleep in a knitted mitten, a bunny peeking out of one, a puppy running off with a mitten, a snowman wearing mittens, mittens drying by the fire and mittens wrapped around a mug of hot cocoa. They suit five- to eight-year-olds.",
      },
      {
        heading: "Patterned mittens for older kids",
        body:
          "The detailed pages are for children who like small spaces: Nordic mittens with reindeer and snowflake bands, a mitten mandala, a whole winter scene inside a mitten outline, a shop window full of mittens and hats, and a snowball fight in the park.",
      },
      {
        heading: "A winter craft with the mitten pages",
        body:
          "Color a pair of mittens, cut them out and punch a hole at each cuff. Tie them together with yarn and hang them on a door, or glue cotton balls along the cuff to make them look fluffy. For a counting game, color five mittens and ask your child to find the matching pairs.",
      },
    ],
    faq: [
      { q: "Are these mitten coloring pages free?", a: "Yes. Every page and the full-set PDF download directly, with no account and no email address." },
      { q: "Is there a blank mitten template?", a: "Yes. The blank mitten template is one large outline with nothing inside, so children can draw their own pattern before coloring, or you can cut it out for a craft." },
      { q: "Which page is easiest for a preschooler?", a: "The mitten with a heart, the mitten with a star or the smiling mitten: one large shape with thick lines and almost no background." },
      { q: "Can I use these in a classroom?", a: "Yes. Each page is one US Letter sheet of black outlines on white, so it copies cleanly, and the full-set PDF prints every page at once." },
    ],
    related: ["winter", "cocoa", "penguin"],
    designs: [
      { slug: "big-mitten", stem: "mitten-big-mitten", title: "Big Mitten", level: "easy", alt: "A single big mitten with a snowflake, plenty of room to decorate" },
      { slug: "mittens-on-a-string", stem: "mitten-mittens-on-a-string", title: "Mittens on a String", level: "easy", alt: "Pair of mittens joined by a string, each with a heart" },
      { slug: "mittens-and-hat", stem: "winter-mittens-and-hat", title: "Mittens and a Pom-Pom Hat", level: "easy", alt: "Pair of mittens and a knitted pom-pom hat with snowflakes", home: "winter" },
      { slug: "blank-mitten-template", stem: "mitten-blank-mitten-template", title: "Blank Mitten Template", level: "easy", alt: "Large blank mitten outline to decorate" },
      { slug: "mitten-with-a-heart", stem: "mitten-mitten-with-a-heart", title: "Mitten with a Heart", level: "easy", alt: "Big mitten with a large heart" },
      { slug: "mitten-with-a-star", stem: "mitten-mitten-with-a-star", title: "Mitten with a Star", level: "easy", alt: "Big mitten with a large star" },
      { slug: "striped-mittens", stem: "mitten-striped-mittens", title: "Striped Mittens", level: "easy", alt: "Pair of mittens with wide stripes" },
      { slug: "polka-dot-mittens", stem: "mitten-polka-dot-mittens", title: "Polka Dot Mittens", level: "easy", alt: "Pair of mittens with big polka dots" },
      { slug: "smiling-mitten", stem: "mitten-smiling-mitten", title: "Smiling Mitten", level: "easy", alt: "Cute mitten with a happy face" },
      { slug: "mitten-and-snowflakes", stem: "mitten-mitten-and-snowflakes", title: "Mitten and Snowflakes", level: "easy", alt: "Big mitten catching three large snowflakes" },
      { slug: "kitten-in-a-mitten", stem: "mitten-kitten-in-a-mitten", title: "Kitten in a Mitten", level: "medium", alt: "Sleepy kitten curled up inside a big knitted mitten" },
      { slug: "mittens-on-the-line", stem: "mitten-mittens-on-the-line", title: "Mittens on the Line", level: "medium", alt: "Five mittens hanging on a clothesline in the snow" },
      { slug: "bunny-in-a-mitten", stem: "mitten-bunny-in-a-mitten", title: "Bunny in a Mitten", level: "medium", alt: "Little bunny peeking out of a knitted mitten in the snow" },
      { slug: "mittens-drying-by-the-fire", stem: "mitten-mittens-drying-by-the-fire", title: "Mittens Drying by the Fire", level: "medium", alt: "Mittens and socks drying in front of a fireplace" },
      { slug: "snowman-with-mittens", stem: "mitten-snowman-with-mittens", title: "Snowman with Mittens", level: "medium", alt: "Smiling snowman wearing mittens, a hat and a scarf" },
      { slug: "mittens-and-cocoa", stem: "mitten-mittens-and-cocoa", title: "Mittens and Hot Cocoa", level: "medium", alt: "Mittens wrapped around a mug of hot cocoa" },
      { slug: "puppy-with-a-mitten", stem: "mitten-puppy-with-a-mitten", title: "Puppy with a Mitten", level: "medium", alt: "Playful puppy carrying a mitten in the snow" },
      { slug: "catching-snowflakes", stem: "mitten-catching-snowflakes", title: "Catching Snowflakes", level: "medium", alt: "Child in mittens catching snowflakes" },
      { slug: "mittens-and-sled", stem: "mitten-mittens-and-sled", title: "Mittens and a Sled", level: "medium", alt: "Mittens and a hat resting on a wooden sled" },
      { slug: "patterned-mittens", stem: "mitten-patterned-mittens", title: "Patterned Mittens", level: "detailed", alt: "Pair of large mittens filled with stripes, zigzags, hearts, stars and snowflakes" },
      { slug: "building-a-snowman", stem: "mitten-building-a-snowman", title: "Building a Snowman", level: "detailed", alt: "Two children in mittens building a snowman in a snowy yard with a dog" },
      { slug: "nordic-mittens", stem: "mitten-nordic-mittens", title: "Nordic Pattern Mittens", level: "detailed", alt: "Pair of mittens with Nordic reindeer and snowflake patterns" },
      { slug: "mitten-mandala", stem: "mitten-mitten-mandala", title: "Mitten Mandala", level: "detailed", alt: "Large mitten filled with a flower and snowflake mandala" },
      { slug: "winter-scene-in-a-mitten", stem: "mitten-winter-scene-in-a-mitten", title: "Winter Scene in a Mitten", level: "detailed", alt: "Large mitten with a winter scene inside" },
      { slug: "snowball-fight", stem: "mitten-snowball-fight", title: "Snowball Fight", level: "detailed", alt: "Children in mittens having a snowball fight" },
      { slug: "mitten-shop-window", stem: "mitten-mitten-shop-window", title: "Mitten Shop Window", level: "detailed", alt: "Shop window full of mittens, hats and scarves" },
      { slug: "winter-clothes", stem: "mitten-winter-clothes", title: "Winter Clothes", level: "detailed", alt: "Winter clothes laid out: mittens, scarf, hat, boots and coat" },
    ],
  },
  {
    id: "cocoa",
    hub: "hot-cocoa-coloring-pages",
    keyword: "hot cocoa coloring pages",
    h1: "Hot Cocoa Coloring Pages",
    metaTitle: "Hot Cocoa Coloring Pages — 27 Free Hot Chocolate Printables",
    description: "27 free hot cocoa and hot chocolate coloring pages for kids: cute mugs and marshmallows, animals with cocoa, a cocoa stand, a cocoa café and a cocoa-mug village.",
    nav: "Hot Cocoa",
    intro:
      "27 free hot cocoa coloring pages, also called hot chocolate coloring pages. Toddlers get big, cute mugs piled with marshmallows; five- to eight-year-olds get penguins, polar bears and snowmen holding their cocoa; older kids get a cocoa café, a hot cocoa bar and a whole village of cocoa-mug houses. Every page prints on one US Letter sheet, and the full set is a single PDF. No sign-up needed.",
    sections: [
      {
        heading: "Cute and easy cocoa mugs",
        body:
          "The easy pages are one big mug or cup with thick outlines: a mug with whipped cream, a smiling mug, marshmallow friends, a to-go cup, two mugs clinking together, a mug with a candy cane. They are made for ages 3 to 5, and they are a good way to practice colors: brown for the cocoa, pink or white for the marshmallows, any color at all for the mug.",
      },
      {
        heading: "Animals and friends with hot cocoa",
        body:
          "In the medium section, a penguin, a polar bear, a bunny and a snowman each hold their own mug, a kitten peeks out of a giant cocoa mug, and children sell cocoa at a stand in the snow or warm up after sledding. These pages suit five- to eight-year-olds and pair well with the penguin and polar bear pages.",
      },
      {
        heading: "Detailed cocoa scenes for older kids",
        body:
          "The detailed pages are full scenes: a cozy café with mugs on the shelves and cakes under glass, a hot cocoa bar with jars of toppings, a family making cocoa in the kitchen, a winter picnic, a board-game night and a whimsical village where every house is a cocoa mug. The patterned mug is split into small decorative bands for slow, careful coloring.",
      },
      {
        heading: "Pair it with real cocoa",
        body:
          "These pages fit a snow day or a cozy evening: print a few, make a pot of cocoa, and color while it cools. For a winter party, set out the hot cocoa bar page and let each child color their own mug design before choosing toppings. The cocoa stand page works as a pretend-play prompt: what would your child's stand sell, and for how much?",
      },
    ],
    faq: [
      { q: "Are these hot cocoa coloring pages free?", a: "Yes. Each page and the full-set PDF download directly, with no account or email." },
      { q: "Are these the same as hot chocolate coloring pages?", a: "Yes. Hot cocoa and hot chocolate mean the same warm drink here, so search either name and these pages fit." },
      { q: "Which page is easiest for a toddler?", a: "The mug of hot cocoa, the smiling cocoa mug or the marshmallow friends: one big shape with thick lines and no background." },
      { q: "What color should my child use for cocoa?", a: "Brown crayons or markers for the drink, and leave the marshmallows and whipped cream white or color them light pink." },
    ],
    related: ["winter", "mitten", "christmas"],
    designs: [
      { slug: "cocoa-mug", stem: "cocoa-cocoa-mug", title: "Mug of Hot Cocoa", level: "easy", alt: "Big mug of hot cocoa with whipped cream and marshmallows" },
      { slug: "happy-cocoa-mug", stem: "cocoa-happy-cocoa-mug", title: "Happy Cocoa Mug", level: "easy", alt: "Cute smiling mug of hot cocoa with marshmallows" },
      { slug: "marshmallow-friends", stem: "cocoa-marshmallow-friends", title: "Marshmallow Friends", level: "easy", alt: "Three cute smiling marshmallows" },
      { slug: "cocoa-to-go-cup", stem: "cocoa-cocoa-to-go-cup", title: "Cocoa To-Go Cup", level: "easy", alt: "Tall to-go cup of hot cocoa with steam" },
      { slug: "cocoa-with-a-candy-cane", stem: "cocoa-cocoa-with-a-candy-cane", title: "Cocoa with a Candy Cane", level: "easy", alt: "Big mug of hot cocoa with a candy cane" },
      { slug: "two-cocoa-mugs", stem: "cocoa-two-cocoa-mugs", title: "Two Cocoa Mugs", level: "easy", alt: "Two mugs of hot cocoa clinking together" },
      { slug: "cocoa-and-a-cookie", stem: "cocoa-cocoa-and-a-cookie", title: "Cocoa and a Cookie", level: "easy", alt: "Mug of hot cocoa with a big cookie" },
      { slug: "snowflake-cocoa-mug", stem: "cocoa-snowflake-cocoa-mug", title: "Snowflake Cocoa Mug", level: "easy", alt: "Big snowflake mug full of hot cocoa" },
      { slug: "cocoa-pot", stem: "cocoa-cocoa-pot", title: "Pot of Hot Cocoa", level: "easy", alt: "Pot of hot cocoa with a ladle" },
      { slug: "hot-cocoa", stem: "winter-hot-cocoa", title: "Hot Cocoa by the Window", level: "medium", alt: "Mug of hot cocoa with marshmallows and cookies by a frosty window", home: "winter" },
      { slug: "cocoa-and-a-book", stem: "cocoa-cocoa-and-a-book", title: "Cocoa and a Good Book", level: "medium", alt: "Mug of hot cocoa beside an open book, a blanket and cookies" },
      { slug: "penguin-with-cocoa", stem: "cocoa-penguin-with-cocoa", title: "Penguin with Hot Cocoa", level: "medium", alt: "Cute penguin in a knitted hat holding a mug of hot cocoa" },
      { slug: "polar-bear-with-cocoa", stem: "cocoa-polar-bear-with-cocoa", title: "Polar Bear with Hot Cocoa", level: "medium", alt: "Cute polar bear holding a mug of hot cocoa" },
      { slug: "bunny-with-cocoa", stem: "cocoa-bunny-with-cocoa", title: "Bunny with Hot Cocoa", level: "medium", alt: "Bunny wrapped in a blanket sipping hot cocoa" },
      { slug: "snowman-with-cocoa", stem: "cocoa-snowman-with-cocoa", title: "Snowman with Hot Cocoa", level: "medium", alt: "Snowman holding a mug of hot cocoa" },
      { slug: "cat-in-a-cocoa-mug", stem: "cocoa-cat-in-a-cocoa-mug", title: "Kitten in a Cocoa Mug", level: "medium", alt: "Kitten peeking out of a giant cocoa mug" },
      { slug: "cocoa-in-a-blanket", stem: "cocoa-cocoa-in-a-blanket", title: "Cocoa in a Blanket", level: "medium", alt: "Child in a blanket on a couch with hot cocoa" },
      { slug: "cocoa-stand", stem: "cocoa-cocoa-stand", title: "Hot Cocoa Stand", level: "medium", alt: "Two children running a hot cocoa stand in the snow" },
      { slug: "cocoa-after-sledding", stem: "cocoa-cocoa-after-sledding", title: "Cocoa After Sledding", level: "medium", alt: "Child with a sled drinking hot cocoa in the snow" },
      { slug: "hot-cocoa-bar", stem: "cocoa-hot-cocoa-bar", title: "Hot Cocoa Bar", level: "detailed", alt: "Hot cocoa bar with a pot, mugs, jars of marshmallows and sprinkles" },
      { slug: "cocoa-by-the-fire", stem: "cocoa-cocoa-by-the-fire", title: "Cocoa by the Fire", level: "detailed", alt: "Two children in pajamas drinking hot cocoa by the fireplace with a sleeping cat" },
      { slug: "cocoa-cafe", stem: "cocoa-cocoa-cafe", title: "Cocoa Café", level: "detailed", alt: "Cozy café with mugs, a cocoa pot and cakes" },
      { slug: "patterned-cocoa-mug", stem: "cocoa-patterned-cocoa-mug", title: "Patterned Cocoa Mug", level: "detailed", alt: "Large mug with decorative patterns and marshmallows" },
      { slug: "winter-picnic", stem: "cocoa-winter-picnic", title: "Winter Cocoa Picnic", level: "detailed", alt: "Family having a winter picnic with hot cocoa" },
      { slug: "making-cocoa", stem: "cocoa-making-cocoa", title: "Making Hot Cocoa", level: "detailed", alt: "Parent and children making hot cocoa in the kitchen" },
      { slug: "cocoa-mug-village", stem: "cocoa-cocoa-mug-village", title: "Cocoa Mug Village", level: "detailed", alt: "Whimsical snowy village of cocoa-mug houses" },
      { slug: "cocoa-and-games", stem: "cocoa-cocoa-and-games", title: "Cocoa and Game Night", level: "detailed", alt: "Children playing a board game with hot cocoa" },
    ],
  },
  {
    id: "polar-bear",
    hub: "polar-bear-coloring-pages",
    keyword: "polar bear coloring pages",
    h1: "Polar Bear Coloring Pages",
    metaTitle: "Polar Bear Coloring Pages — 27 Free Printable PDFs for Kids",
    description: "27 free polar bear coloring pages for kids: easy cubs and cute bears, polar bears sledding and swimming, and realistic polar bears and Arctic scenes for older kids.",
    nav: "Polar Bears",
    intro:
      "27 free polar bear coloring pages, from a big friendly polar bear face for toddlers to realistic bears crossing the ice and a whole Arctic shore with walruses and icebergs. They are sorted from easy to detailed, each prints on one US Letter sheet, and the full set is one PDF. No sign-up, no email.",
    sections: [
      {
        heading: "Easy polar bears for preschoolers",
        body:
          "The easy pages are one big bear with thick outlines and almost no background: a polar bear face, a sleeping bear, a baby bear on its tummy, a bear in a scarf, a bear waving. They suit ages 3 to 5 and work well for a first coloring session, because there are only a few shapes and each one is large.",
      },
      {
        heading: "Polar bears at play",
        body:
          "The medium pages show polar bears doing what children do in winter: sledding, ice skating, building a snowman, wrestling in the snow. Others show how real polar bears live: swimming between ice floes, hunting at a hole in the ice, standing on a floe while a seal pops up nearby. They suit five- to eight-year-olds.",
      },
      {
        heading: "Realistic polar bears and the Arctic",
        body:
          "For older kids, the detailed section has realistic polar bears with natural proportions and fur, a mother leading two cubs across the snow, a mother in her snow den, polar bears and walruses on an Arctic shore and a bear on top of an iceberg at sunset. The patterned polar bear is divided into small decorative sections, for children who like slow, careful coloring.",
      },
      {
        heading: "How to color a white bear",
        body:
          "Polar bears are white, which is hard to show on white paper. Try light gray, pale blue or even pale yellow for the shadows along the belly and legs, and leave the rest of the fur white. A dark blue sky, blue water or a sunset behind the bear makes it stand out. Their nose is black, and so is their skin under the fur.",
      },
      {
        heading: "Polar bear facts for curious kids",
        body:
          "Polar bears live in the Arctic, near the North Pole. They are strong swimmers and hunt seals from the sea ice. Cubs are born in a snow den in winter and stay with their mother for about two years. Pairing a page with one fact, or a library book about the Arctic, turns a snow day into a small lesson.",
      },
    ],
    faq: [
      { q: "Are these polar bear coloring pages free?", a: "Yes. Every page and the full-set PDF download directly, with no account and no email address." },
      { q: "Which page is best for a preschooler?", a: "The polar bear face, the baby polar bear or the sleeping polar bear: one big animal, thick lines and almost no background." },
      { q: "Do you have realistic polar bear coloring pages?", a: "Yes. The detailed section has a realistic polar bear, a realistic mother with two cubs and Arctic scenes with walruses and icebergs." },
      { q: "Do polar bears and penguins live together?", a: "No. Polar bears live in the Arctic, near the North Pole, and penguins live in the Southern Hemisphere, mostly around Antarctica. Our penguin pages are on a separate page." },
    ],
    related: ["penguin", "winter", "mitten"],
    designs: [
      { slug: "polar-bear-cub", stem: "polar-bear-polar-bear-cub", title: "Polar Bear Cub", level: "easy", alt: "Fluffy polar bear cub sitting on the snow" },
      { slug: "standing-polar-bear", stem: "polar-bear-standing-polar-bear", title: "Standing Polar Bear", level: "easy", alt: "Friendly polar bear standing on all fours" },
      { slug: "polar-bear-face", stem: "polar-bear-polar-bear-face", title: "Polar Bear Face", level: "easy", alt: "Big friendly polar bear face" },
      { slug: "sleeping-polar-bear", stem: "polar-bear-sleeping-polar-bear", title: "Sleeping Polar Bear", level: "easy", alt: "Polar bear sleeping curled up on the snow" },
      { slug: "polar-bear-in-a-scarf", stem: "polar-bear-polar-bear-in-a-scarf", title: "Polar Bear in a Scarf", level: "easy", alt: "Cute polar bear in a striped scarf and hat" },
      { slug: "polar-bear-with-a-fish", stem: "polar-bear-polar-bear-with-a-fish", title: "Polar Bear with a Fish", level: "easy", alt: "Cute polar bear proudly holding a fish" },
      { slug: "waving-polar-bear", stem: "polar-bear-waving-polar-bear", title: "Waving Polar Bear", level: "easy", alt: "Cute polar bear standing up and waving" },
      { slug: "polar-bear-on-ice", stem: "polar-bear-polar-bear-on-ice", title: "Polar Bear on an Ice Block", level: "easy", alt: "Small polar bear sitting on a block of ice" },
      { slug: "baby-polar-bear", stem: "polar-bear-baby-polar-bear", title: "Baby Polar Bear", level: "easy", alt: "Tiny baby polar bear lying on its tummy" },
      { slug: "polar-bear-and-cub", stem: "winter-polar-bear-and-cub", title: "Polar Bear and Cub", level: "medium", alt: "Polar bear mother and cub with icebergs behind them", home: "winter" },
      { slug: "polar-bear-swimming", stem: "polar-bear-polar-bear-swimming", title: "Polar Bear Swimming", level: "medium", alt: "Polar bear swimming among ice floes" },
      { slug: "polar-bear-fishing", stem: "polar-bear-polar-bear-fishing", title: "Polar Bear Fishing", level: "medium", alt: "Polar bear on the ice peering into a fishing hole" },
      { slug: "polar-bear-sledding", stem: "polar-bear-polar-bear-sledding", title: "Polar Bear Sledding", level: "medium", alt: "Polar bear riding a sled down a snowy hill" },
      { slug: "polar-bear-ice-skating", stem: "polar-bear-polar-bear-ice-skating", title: "Polar Bear Ice Skating", level: "medium", alt: "Polar bear in a scarf ice skating" },
      { slug: "polar-bear-and-snowman", stem: "polar-bear-polar-bear-and-snowman", title: "Polar Bear and Snowman", level: "medium", alt: "Polar bear cub giving its scarf to a snowman" },
      { slug: "polar-bear-on-an-ice-floe", stem: "polar-bear-polar-bear-on-an-ice-floe", title: "Polar Bear on an Ice Floe", level: "medium", alt: "Polar bear on a floating ice floe with a seal nearby" },
      { slug: "polar-bear-cubs-wrestling", stem: "polar-bear-polar-bear-cubs-wrestling", title: "Polar Bear Cubs Playing", level: "medium", alt: "Two polar bear cubs wrestling in the snow" },
      { slug: "polar-bear-and-arctic-fox", stem: "polar-bear-polar-bear-and-arctic-fox", title: "Polar Bear and Arctic Fox", level: "medium", alt: "Polar bear and arctic fox sitting side by side" },
      { slug: "polar-bear-in-the-snow", stem: "polar-bear-polar-bear-in-the-snow", title: "Polar Bear in the Snow", level: "medium", alt: "Polar bear walking through falling snow" },
      { slug: "arctic-polar-bears", stem: "polar-bear-arctic-polar-bears", title: "Polar Bears Under the Northern Lights", level: "detailed", alt: "Two polar bears on an icy shore under the northern lights with a seal and an arctic fox" },
      { slug: "polar-bears-playing", stem: "polar-bear-polar-bears-playing", title: "Polar Bear Cubs Playing", level: "detailed", alt: "Mother polar bear watching two cubs slide down a snowy hill" },
      { slug: "realistic-polar-bear", stem: "polar-bear-realistic-polar-bear", title: "Realistic Polar Bear", level: "detailed", alt: "Realistic polar bear walking across the ice" },
      { slug: "realistic-polar-bear-and-cubs", stem: "polar-bear-realistic-polar-bear-and-cubs", title: "Realistic Polar Bear and Cubs", level: "detailed", alt: "Realistic mother polar bear with two cubs" },
      { slug: "patterned-polar-bear", stem: "polar-bear-patterned-polar-bear", title: "Patterned Polar Bear", level: "detailed", alt: "Large polar bear filled with decorative patterns" },
      { slug: "polar-bear-den", stem: "polar-bear-polar-bear-den", title: "Polar Bear Snow Den", level: "detailed", alt: "Mother polar bear in a snow den with two tiny cubs" },
      { slug: "polar-bears-and-walruses", stem: "polar-bear-polar-bears-and-walruses", title: "Polar Bears and Walruses", level: "detailed", alt: "Arctic shore with polar bears, walruses and icebergs" },
      { slug: "polar-bear-on-an-iceberg", stem: "polar-bear-polar-bear-on-an-iceberg", title: "Polar Bear on an Iceberg", level: "detailed", alt: "Polar bear on top of an iceberg at sunset" },
    ],
  },
  {
    id: "penguin",
    hub: "penguin-coloring-pages",
    keyword: "penguin coloring pages",
    h1: "Penguin Coloring Pages",
    metaTitle: "Penguin Coloring Pages — 27 Free Printable PDFs (Easy, Cute & Realistic)",
    description: "27 free penguin coloring pages for kids: easy and cute penguins for toddlers, sledding and skating penguins, and realistic emperor and king penguins for older kids.",
    nav: "Penguins",
    intro:
      "27 free penguin coloring pages, sorted from easy to detailed. Toddlers get big, cute penguins with thick lines: a baby penguin, a kawaii penguin, a penguin with a fish. Five- to eight-year-olds get penguins sledding, skating and building a snowman. Older kids get realistic emperor and king penguins, a patterned penguin and whole penguin colonies. Every page prints on one US Letter sheet, and the full set is one PDF. No sign-up, no email.",
    sections: [
      {
        heading: "Easy and cute penguins for little kids",
        body:
          "The easy section is made for ages 3 to 5: one large penguin, thick outlines and almost no background, so small hands can stay inside the lines. Most of them are cute on purpose, with round bodies, big eyes and a hat, scarf or earmuffs that give a child something to color in a bright color. If your child is just starting, the baby penguin and the kawaii penguin have the fewest shapes; the penguin with a balloon and the penguin with a heart make good cards for a grandparent.",
      },
      {
        heading: "Penguins doing things",
        body:
          "The medium pages put a penguin in a small scene: skating on a frozen pond, riding a sled, diving off the ice, fishing through a hole, building a snowman or waddling in a line with four friends. They suit five- to eight-year-olds who can handle a background but still like big shapes. Ask your child to tell the story of the page before they color it: where is the penguin going, and what happens next?",
      },
      {
        heading: "Realistic and detailed penguins for older kids",
        body:
          "Children from about eight like pages that look real. The realistic emperor penguin stands tall with its chick at its feet, the king penguins line up on a pebbly beach, and the rockhopper penguins hop across rocks with their spiky yellow crests. The patterned penguin is split into small sections of snowflakes, waves and zigzags, close to an adult coloring page, and the snowball fight and the colony under the southern lights are full scenes with dozens of things to color.",
      },
      {
        heading: "How to color a penguin",
        body:
          "Most penguins have a black back and head and a white front. A black crayon or marker for the back, with the belly left white or shaded lightly in gray, looks right. Emperor and king penguins have a yellow-orange patch on the neck and an orange stripe on the beak, and rockhoppers have bright yellow eyebrows, which gives kids a reason to reach for warm colors. On white paper, light blue makes ice and snow stand out.",
      },
      {
        heading: "Penguin facts to share while coloring",
        body:
          "Almost all penguins live in the Southern Hemisphere, many around Antarctica, so they never meet polar bears, which live in the Arctic. Penguins can't fly, but they swim fast, steering with their flippers. Emperor penguin dads keep the egg warm on their feet through the winter. A fact on the fridge next to a finished page is an easy way to turn coloring into a little science lesson.",
      },
    ],
    faq: [
      { q: "Are these penguin coloring pages free?", a: "Yes. Every page and the full-set PDF download directly, with no account or email." },
      { q: "Which penguin page is easiest for a toddler?", a: "The baby penguin or the kawaii penguin: one round shape with big eyes, thick lines and no background." },
      { q: "Do you have realistic penguin coloring pages?", a: "Yes. The detailed section has a realistic emperor penguin with its chick, king penguins on a beach and rockhopper penguins on the rocks." },
      { q: "Where do penguins live?", a: "Almost all penguins live in the Southern Hemisphere, many around Antarctica. They don't share a home with polar bears, which live in the Arctic; those are on our polar bear coloring pages." },
      { q: "Can I print the whole set at once?", a: "Yes. The Download all button gives one PDF with every penguin page, one per US Letter sheet." },
    ],
    related: ["polar-bear", "winter", "cocoa"],
    designs: [
      { slug: "baby-penguin", stem: "penguin-baby-penguin", title: "Baby Penguin", level: "easy", alt: "Round fluffy baby penguin chick with big eyes" },
      { slug: "cute-penguin", stem: "penguin-cute-penguin", title: "Cute Penguin in a Hat", level: "easy", alt: "Cute chubby penguin in a pom-pom hat, waving" },
      { slug: "penguin-on-ice", stem: "winter-penguin-on-ice", title: "Penguin on the Ice", level: "easy", alt: "Happy penguin in a striped scarf standing on a block of ice", home: "winter" },
      { slug: "penguin-with-a-fish", stem: "penguin-penguin-with-a-fish", title: "Penguin with a Fish", level: "easy", alt: "Happy chubby penguin holding a big fish" },
      { slug: "penguin-in-earmuffs", stem: "penguin-penguin-in-earmuffs", title: "Penguin in Earmuffs", level: "easy", alt: "Cute penguin wearing fluffy earmuffs and mittens" },
      { slug: "sleepy-penguin", stem: "penguin-sleepy-penguin", title: "Sleepy Penguin", level: "easy", alt: "Sleepy baby penguin curled up on the snow in a nightcap" },
      { slug: "penguin-and-snowball", stem: "penguin-penguin-and-snowball", title: "Penguin with a Snowball", level: "easy", alt: "Cute penguin holding up a big snowball" },
      { slug: "penguin-with-a-heart", stem: "penguin-penguin-with-a-heart", title: "Penguin with a Heart", level: "easy", alt: "Cute penguin hugging a big heart" },
      { slug: "kawaii-penguin", stem: "penguin-kawaii-penguin", title: "Kawaii Penguin", level: "easy", alt: "Round kawaii penguin with huge sparkly eyes and rosy cheeks" },
      { slug: "penguin-with-a-balloon", stem: "penguin-penguin-with-a-balloon", title: "Penguin with a Balloon", level: "easy", alt: "Cute penguin holding one big balloon" },
      { slug: "sliding-penguin", stem: "penguin-sliding-penguin", title: "Sliding Penguin", level: "medium", alt: "Happy penguin sliding on its belly down a snowy slope" },
      { slug: "penguin-and-chick", stem: "penguin-penguin-and-chick", title: "Penguin and Chick", level: "medium", alt: "Penguin parent with a fluffy chick standing on its feet" },
      { slug: "ice-skating-penguin", stem: "penguin-ice-skating-penguin", title: "Ice Skating Penguin", level: "medium", alt: "Penguin in a scarf ice skating on a frozen pond" },
      { slug: "penguin-family", stem: "penguin-penguin-family", title: "Penguin Family", level: "medium", alt: "Penguin family of two parents and two chicks on the ice" },
      { slug: "penguin-on-a-sled", stem: "penguin-penguin-on-a-sled", title: "Penguin on a Sled", level: "medium", alt: "Penguin riding a sled down a snowy hill" },
      { slug: "penguin-builds-a-snowman", stem: "penguin-penguin-builds-a-snowman", title: "Penguin Builds a Snowman", level: "medium", alt: "Penguin putting a hat on the snowman it built" },
      { slug: "penguins-in-a-row", stem: "penguin-penguins-in-a-row", title: "Penguins Waddling in a Row", level: "medium", alt: "Five penguins waddling in a line across the snow" },
      { slug: "penguin-diving", stem: "penguin-penguin-diving", title: "Penguin Diving In", level: "medium", alt: "Penguin diving off the ice into the sea with a splash" },
      { slug: "penguin-ice-fishing", stem: "penguin-penguin-ice-fishing", title: "Penguin Ice Fishing", level: "medium", alt: "Penguin ice fishing with a little rod and a bucket" },
      { slug: "penguin-colony", stem: "penguin-penguin-colony", title: "Penguin Colony", level: "detailed", alt: "Penguin colony on an icy shore with chicks, divers and icebergs" },
      { slug: "penguins-underwater", stem: "penguin-penguins-underwater", title: "Penguins Underwater", level: "detailed", alt: "Three penguins swimming underwater after fish among bubbles and seaweed" },
      { slug: "realistic-emperor-penguin", stem: "penguin-realistic-emperor-penguin", title: "Realistic Emperor Penguin", level: "detailed", alt: "Realistic emperor penguin standing tall with a chick at its feet" },
      { slug: "king-penguins", stem: "penguin-king-penguins", title: "King Penguins on the Beach", level: "detailed", alt: "Group of realistic king penguins on a pebbly beach" },
      { slug: "patterned-penguin", stem: "penguin-patterned-penguin", title: "Patterned Penguin", level: "detailed", alt: "Large penguin filled with snowflake, wave, dot and zigzag patterns" },
      { slug: "penguin-snowball-fight", stem: "penguin-penguin-snowball-fight", title: "Penguin Snowball Fight", level: "detailed", alt: "Penguins having a snowball fight between two snow forts" },
      { slug: "rockhopper-penguins", stem: "penguin-rockhopper-penguins", title: "Rockhopper Penguins", level: "detailed", alt: "Rockhopper penguins with spiky crests hopping across rocks" },
      { slug: "penguins-under-the-southern-lights", stem: "penguin-penguins-under-the-southern-lights", title: "Penguins Under the Southern Lights", level: "detailed", alt: "Penguin colony at night under the southern lights" },
    ],
  },
  {
    id: "dog",
    hub: "dog-coloring-pages",
    keyword: "dog coloring pages",
    h1: "Dog and Puppy Coloring Pages",
    metaTitle: "Dog Coloring Pages & Puppy Coloring Pages — Free PDFs",
    description: "Free printable dog and puppy coloring pages: a sleepy puppy, a dalmatian, a bubble bath, fetch at the park and more. Easy to detailed, print one or all.",
    nav: "Dogs & Puppies",
    intro:
      "Seven free dog and puppy coloring pages, sorted from easy to detailed. Start a three-year-old on the puppy with a ball; give an older child the park scene or the three puppies by the doghouse. Every page is one US Letter sheet, and the whole set comes in a single PDF.",
    sections: [
      {
        heading: "Puppies for little ones, scenes for older kids",
        body:
          "The puppy with a ball and the sleepy puppy in its bed are big, simple shapes. The dalmatian, the golden retriever jumping in autumn leaves and the dog in the bubble bath have a little more to color around them. The park and doghouse pages are busy scenes with trees, flowers and more than one dog.",
      },
      {
        heading: "Make it their dog",
        body:
          "Kids with a dog at home like coloring the picture to match: brown patches, a black nose, a red collar. The dalmatian is a good one for practicing spots, and the leaves page is a chance to use every fall color in the box.",
      },
    ],
    faq: [
      { q: "Are these dog coloring pages free?", a: "Yes. Every page and the full-set PDF download directly, with no account or email." },
      { q: "Which pages are best for toddlers?", a: "The puppy with a ball and the sleepy puppy have the fewest, largest shapes." },
      { q: "Do you have specific breeds?", a: "The set includes a dalmatian and a golden retriever puppy, and the doghouse page has a corgi-style puppy among three different breeds. The rest are friendly mixed-breed dogs." },
    ],
    related: ["dragon", "winter"],
    designs: [
      { slug: "puppy-with-ball", stem: "dog-puppy-with-ball", title: "Puppy with a Ball", level: "easy", alt: "Happy puppy sitting next to a ball" },
      { slug: "sleepy-puppy", stem: "dog-sleepy-puppy", title: "Sleepy Puppy", level: "easy", alt: "Puppy curled up asleep in a round dog bed" },
      { slug: "dalmatian-puppy", stem: "dog-dalmatian-puppy", title: "Dalmatian Puppy", level: "medium", alt: "Spotted dalmatian puppy wagging its tail next to a bone" },
      { slug: "puppy-in-leaves", stem: "dog-puppy-in-leaves", title: "Puppy in the Leaves", level: "medium", alt: "Golden retriever puppy jumping in a pile of autumn leaves" },
      { slug: "dog-bath-time", stem: "dog-dog-bath-time", title: "Bath Time", level: "medium", alt: "Small dog in a bubble bath with a rubber duck" },
      { slug: "dog-and-child-at-park", stem: "dog-dog-and-child-at-park", title: "Fetch at the Park", level: "detailed", alt: "Child throwing a stick for a dog in a park with trees and a bench" },
      { slug: "puppies-and-doghouse", stem: "dog-puppies-and-doghouse", title: "Three Puppies by the Doghouse", level: "detailed", alt: "Three puppies of different breeds playing by a wooden doghouse" },
    ],
  },
  {
    id: "dragon",
    hub: "dragon-coloring-pages",
    keyword: "dragon coloring pages",
    h1: "Dragon Coloring Pages",
    metaTitle: "Dragon Coloring Pages for Kids — Free Printable PDFs",
    description: "Free printable dragon coloring pages for kids: a baby dragon hatching, a dragon reading, a castle dragon, treasure and more. Friendly, not scary. Print one or all.",
    nav: "Dragons",
    intro:
      "Seven free dragon coloring pages, all friendly rather than scary, from a baby dragon hatching out of its egg to a big dragon flying over mountains. They run from easy to detailed, each prints on one US Letter page, and the whole set is one PDF.",
    sections: [
      {
        heading: "Cute dragons and big adventures",
        body:
          "The hatching baby dragon and the little dragon holding flowers are the easiest: large shapes, round faces. The dragon reading under a tree, curled around a castle tower and toasting marshmallows at a campfire add a setting. The dragon asleep on its treasure and the one flying over the mountains are detailed scenes with lots of small shapes, such as coins, crowns, trees and a winding river.",
      },
      {
        heading: "Scales, wings and color ideas",
        body:
          "Dragons can be any color, which is half the fun. Older kids can fill each scale with a pattern of stripes, dots or two alternating colors, and make the wings a lighter shade than the body. The treasure page rewards metallic or yellow crayons.",
      },
    ],
    faq: [
      { q: "Are these dragon coloring pages scary?", a: "No. Every dragon here is friendly: smiling, reading, sleeping or roasting marshmallows. They suit young children." },
      { q: "Are they free to print?", a: "Yes. Each page and the full-set PDF download directly, with no sign-up." },
      { q: "Which dragon is best for a preschooler?", a: "The baby dragon hatching from its egg and the dragon holding flowers have the biggest, simplest shapes." },
    ],
    related: ["monster-truck", "dog"],
    designs: [
      { slug: "baby-dragon-hatching", stem: "dragon-baby-dragon-hatching", title: "Baby Dragon Hatching", level: "easy", alt: "Cute baby dragon hatching from a spotted egg" },
      { slug: "dragon-with-flowers", stem: "dragon-dragon-with-flowers", title: "Dragon with Flowers", level: "easy", alt: "Small friendly dragon holding a bunch of flowers" },
      { slug: "dragon-reading-a-book", stem: "dragon-dragon-reading-a-book", title: "Dragon Reading a Book", level: "medium", alt: "Friendly dragon sitting under a tree reading a book" },
      { slug: "dragon-on-castle", stem: "dragon-dragon-on-castle", title: "Dragon on the Castle Tower", level: "medium", alt: "Friendly dragon curled around a castle tower with flags" },
      { slug: "dragon-campfire", stem: "dragon-dragon-campfire", title: "Dragon at the Campfire", level: "medium", alt: "Dragon toasting a marshmallow over a campfire" },
      { slug: "dragon-treasure", stem: "dragon-dragon-treasure", title: "Dragon’s Treasure", level: "detailed", alt: "Dragon asleep on a pile of coins, crowns and jewels in a cave" },
      { slug: "dragon-over-mountains", stem: "dragon-dragon-over-mountains", title: "Dragon over the Mountains", level: "detailed", alt: "Large dragon flying over mountains, a river and a forest" },
    ],
  },
  {
    id: "monster-truck",
    hub: "monster-truck-coloring-pages",
    keyword: "monster truck coloring pages",
    h1: "Monster Truck Coloring Pages",
    metaTitle: "Monster Truck Coloring Pages — Free Printable PDFs",
    description: "Free printable monster truck coloring pages: big wheels, flame trucks, a dinosaur truck, mud races, jumps and a stadium wheelie. Easy to detailed.",
    nav: "Monster Trucks",
    intro:
      "Seven free monster truck coloring pages, from a simple side view with giant wheels to a stadium wheelie in front of a cheering crowd. All the trucks are our own designs, with no brand names or logos, so kids can paint them however they like. Each page is one US Letter sheet; the full set is one PDF.",
    sections: [
      {
        heading: "Start simple, then add the action",
        body:
          "The big-wheels truck and the flame truck are the easiest: a single truck, bold outlines, large tires. The dirt-ramp jump, the mud race and the dinosaur truck add motion and a background. The truck crushing old cars and the stadium wheelie are detailed scenes with crowds, lights and a lot of tire tread to fill in.",
      },
      {
        heading: "Design your own truck",
        body:
          "Because none of these trucks belongs to a real team, kids get to invent one: give it a name, pick its colors, add stripes or flames, and draw a logo on the blank door. The dinosaur truck is a favorite for kids who like both.",
      },
    ],
    faq: [
      { q: "Are these monster truck coloring pages free?", a: "Yes. Every page and the full-set PDF download directly, with no account or email." },
      { q: "Are these real monster trucks?", a: "No. They are original drawings, not copies of trucks from shows or events, so there are no names or logos on them." },
      { q: "Which page is easiest?", a: "The big-wheels truck: one truck seen from the side, with very large, simple shapes." },
    ],
    related: ["dragon", "dog"],
    designs: [
      { slug: "big-wheels-truck", stem: "monster-truck-big-wheels-truck", title: "Big Wheels Truck", level: "easy", alt: "Simple monster truck seen from the side with very big wheels" },
      { slug: "flame-truck", stem: "monster-truck-flame-truck", title: "Flame Truck", level: "easy", alt: "Monster truck from the front with roof lights and flame shapes" },
      { slug: "truck-jump", stem: "monster-truck-truck-jump", title: "Dirt Ramp Jump", level: "medium", alt: "Monster truck in mid-air after jumping off a dirt ramp" },
      { slug: "mud-race", stem: "monster-truck-mud-race", title: "Mud Race", level: "medium", alt: "Two monster trucks racing through a muddy track" },
      { slug: "dinosaur-truck", stem: "monster-truck-dinosaur-truck", title: "Dinosaur Monster Truck", level: "medium", alt: "Monster truck shaped like a dinosaur with spikes and a tail" },
      { slug: "truck-over-cars", stem: "monster-truck-truck-over-cars", title: "Crushing Old Cars", level: "detailed", alt: "Monster truck driving over a row of old cars in an arena" },
      { slug: "stadium-wheelie", stem: "monster-truck-stadium-wheelie", title: "Stadium Wheelie", level: "detailed", alt: "Monster truck doing a wheelie in a stadium full of fans" },
    ],
  },
  {
    id: "princess",
    hub: "princess-coloring-pages",
    keyword: "princess coloring pages",
    h1: "Princess Coloring Pages",
    metaTitle: "Princess Coloring Pages for Kids — Free Printable PDFs",
    description: "Free princess coloring pages with original princesses: a castle balcony, a unicorn ride, a friendly dragon and a garden tea party. Easy to detailed.",
    nav: "Princesses",
    intro:
      "Seven free princess coloring pages with our own princesses, sorted from easy to detailed. The smiling little princess and the jeweled crown are big, simple shapes for preschoolers; the castle, the unicorn ride and the princess reading to a friendly dragon suit five- to eight-year-olds; the garden tea party and the royal garden are full scenes for older kids. Every page prints on one US Letter sheet, and the whole set is one PDF.",
    sections: [
      {
        heading: "A princess for every age",
        body:
          "Small children do best with one big figure and wide spaces, which is why the first two pages are a single princess and a single crown. The middle pages add a setting: towers and a drawbridge, a meadow with a unicorn, a rock where the princess reads to a dragon. The last two are busy scenes, a tea table set with cakes and teacups for a teddy bear, a bunny and a kitten, and a garden path past a fountain and rose bushes to the castle.",
      },
      {
        heading: "Not a movie princess",
        body:
          "These princesses are drawn for this site and don’t copy any film or toy character, so your child decides her hair, her dress and her colors. That makes them a good match for a dress-up afternoon: color the princess to look like your child’s own costume, then color the crown to match.",
      },
    ],
    faq: [
      { q: "Are these princess coloring pages free?", a: "Yes. Every page and the full-set PDF download directly, with no account or email." },
      { q: "Are these Disney princesses?", a: "No. They are original princesses drawn for LaMill Store, so they can be printed and shared freely." },
      { q: "Which page is best for a three-year-old?", a: "The little princess holding a flower, or the crown on its cushion: each is one large shape with thick lines." },
    ],
    related: ["unicorn", "ballerina"],
    designs: [
      { slug: "little-princess", stem: "princess-little-princess", title: "Little Princess", level: "easy", alt: "Smiling little princess in a crown, holding a flower" },
      { slug: "princess-crown", stem: "princess-princess-crown", title: "Princess Crown", level: "easy", alt: "Big jeweled crown on a cushion with tassels" },
      { slug: "princess-castle", stem: "princess-princess-castle", title: "Princess Castle", level: "medium", alt: "Princess waving from a castle balcony with towers, flags and a drawbridge" },
      { slug: "unicorn-princess", stem: "princess-unicorn-princess", title: "Unicorn Princess", level: "medium", alt: "Princess in a flower crown riding a unicorn through a meadow" },
      { slug: "princess-and-dragon", stem: "princess-princess-and-dragon", title: "Princess and the Friendly Dragon", level: "medium", alt: "Princess reading a book to a small friendly dragon" },
      { slug: "princess-tea-party", stem: "princess-princess-tea-party", title: "Princess Tea Party", level: "detailed", alt: "Princess at a garden tea party with a teddy bear, a bunny and a kitten" },
      { slug: "royal-garden", stem: "princess-royal-garden", title: "Princess in the Royal Garden", level: "detailed", alt: "Princess in a royal garden with a fountain, rose bushes and a castle" },
    ],
  },
  {
    id: "music",
    hub: "musical-instrument-coloring-pages",
    keyword: "musical instruments coloring pages",
    h1: "Music and Musical Instrument Coloring Pages",
    metaTitle: "Musical Instrument Coloring Pages — Free Printable PDFs",
    description: "Free music coloring pages for kids: a guitar, a drum, a violin, a piano, dancing music notes, a kids’ band and a room full of instruments.",
    nav: "Music & Instruments",
    intro:
      "Seven free music coloring pages, from a single guitar to a room full of instruments. Preschoolers start with the big acoustic guitar or the drum; school-age kids get the violin on its music stand, a child at the piano and a line of dancing music notes; older kids can color a four-piece kids’ band on stage or name every instrument in the music room. Each page prints on one US Letter sheet, or download the whole set as one PDF.",
    sections: [
      {
        heading: "Learn the instruments while you color",
        body:
          "The instrument room is a quiet quiz: there is a piano, a guitar, a violin, a trumpet, a flute, a xylophone, a tambourine and a drum set. Ask your child to point to the one you name, then which ones you blow, strum, hit or play with a bow. The band page shows four of them being played, so children can see how each one is held.",
      },
      {
        heading: "For music lessons and classrooms",
        body:
          "Pages like these work for the first minutes of a music lesson or as a quiet activity after a concert. A child who has just started violin or piano lessons usually wants to color their own instrument first, and the notes page is a gentle way to talk about notes and the treble clef without any reading.",
      },
    ],
    faq: [
      { q: "Are these music coloring pages free?", a: "Yes. Every page and the full-set PDF download directly, with no account or email." },
      { q: "Which instruments are included?", a: "Guitar, drum, violin, piano and music notes on their own pages; the band page adds a trumpet, and the instrument room adds a flute, a xylophone, a tambourine and a drum set." },
      { q: "Is there an electric guitar?", a: "Not yet; the guitar page is an acoustic guitar, and the band page shows a guitar being played on stage." },
    ],
    related: ["ballerina", "princess"],
    designs: [
      { slug: "guitar", stem: "music-guitar", title: "Guitar", level: "easy", alt: "Big acoustic guitar standing upright" },
      { slug: "drum", stem: "music-drum", title: "Drum", level: "easy", alt: "Big round drum with two drumsticks" },
      { slug: "violin", stem: "music-violin", title: "Violin", level: "medium", alt: "Violin and bow on a music stand, with music notes floating around" },
      { slug: "piano", stem: "music-piano", title: "Piano", level: "medium", alt: "Child playing an upright piano with music notes floating above" },
      { slug: "music-notes", stem: "music-music-notes", title: "Music Notes", level: "medium", alt: "Big music notes and a treble clef dancing along a wavy music staff" },
      { slug: "kids-band", stem: "music-kids-band", title: "Kids’ Band", level: "detailed", alt: "Four kids playing guitar, drums, trumpet and violin on a stage" },
      { slug: "instrument-collection", stem: "music-instrument-collection", title: "Music Room", level: "detailed", alt: "Room of instruments: a piano, guitar, violin, trumpet, flute, xylophone, tambourine and drum set" },
    ],
  },
  {
    id: "ballerina",
    hub: "ballerina-coloring-pages",
    keyword: "ballerina coloring pages",
    h1: "Ballerina and Ballet Coloring Pages",
    metaTitle: "Ballerina Coloring Pages — Free Ballet Printables for Kids",
    description: "Free ballerina and ballet coloring pages: a twirling little ballerina, pointe shoes, a ballerina at the barre, a bunny ballerina, a recital and a ballet class.",
    nav: "Ballet",
    intro:
      "Six free ballet coloring pages, from a little ballerina twirling in her tutu to a whole ballet class at the barre. The ballerina and the pointe shoes are big, simple shapes for preschoolers; the ballerina with curly puffs at the barre and the bunny ballerina suit five- to eight-year-olds; the recital stage and the ballet class are full scenes for older dancers. Every page is one US Letter sheet, and the set comes as one PDF.",
    sections: [
      {
        heading: "Dancers who look like your dancer",
        body:
          "Ballet classes are full of different children, so these pages are too. There is a ballerina with her curly hair in two puffs, and a class of five young dancers who don’t all look alike. Coloring a dancer who looks like them, or like a friend from class, is often what makes a child pick a page first.",
      },
      {
        heading: "Before and after dance class",
        body:
          "Pages like these fill the wait before a lesson or the evening after a recital. The pointe shoes page is a good one for talking about the shoes older dancers wear, and the recital page, with its curtains and bouquets, is a nice keepsake to color after a first performance.",
      },
    ],
    faq: [
      { q: "Are these ballerina coloring pages free?", a: "Yes. Every page and the full-set PDF download directly, with no account or email." },
      { q: "Which page suits a preschooler?", a: "The little ballerina twirling, or the pair of pointe shoes with ribbons: both have a few large shapes and thick lines." },
    ],
    related: ["princess", "music"],
    designs: [
      { slug: "little-ballerina", stem: "ballet-little-ballerina", title: "Little Ballerina", level: "easy", alt: "Little ballerina twirling on her toes in a puffy tutu" },
      { slug: "ballet-shoes", stem: "ballet-ballet-shoes", title: "Ballet Shoes", level: "easy", alt: "Pair of pointe shoes with long ribbons tied in a bow" },
      { slug: "ballerina-at-the-barre", stem: "ballet-ballerina-at-the-barre", title: "Ballerina at the Barre", level: "medium", alt: "Ballerina with curly hair in two puffs practicing at the barre" },
      { slug: "bunny-ballerina", stem: "ballet-bunny-ballerina", title: "Bunny Ballerina", level: "medium", alt: "Bunny ballerina in a tutu posing on a little stage with flowers" },
      { slug: "ballet-recital", stem: "ballet-ballet-recital", title: "Ballet Recital", level: "detailed", alt: "Two young dancers performing on a theater stage with curtains and bouquets" },
      { slug: "ballet-class", stem: "ballet-ballet-class", title: "Ballet Class", level: "detailed", alt: "Ballet class with a teacher and five young ballerinas posing at the barre, a mirror and a piano" },
    ],
  },
  {
    id: "flower",
    hub: "flower-coloring-pages",
    keyword: "flower coloring pages",
    h1: "Flower Coloring Pages for Kids",
    metaTitle: "Flower Coloring Pages for Kids — Sunflower, Rose & More",
    description: "Free flower coloring pages for kids: a sunflower, a daisy, tulips in a pot, a rose, a butterfly on flowers, a garden and a bouquet. Easy to detailed.",
    nav: "Flowers",
    intro:
      "Seven free flower coloring pages for kids, each a flower you can name: a sunflower and a daisy with big, easy petals; tulips in a pot, a single rose and a butterfly landing on flowers for school-age kids; and a whole garden and a bouquet in a patterned vase for older children. Every page prints on one US Letter sheet, or download all seven in one PDF.",
    sections: [
      {
        heading: "Easy flowers first",
        body:
          "Flowers are one of the best first coloring pages because every petal is its own closed space. The sunflower and the daisy have big petals around a round middle, so a toddler can color petal by petal. The rose is the trickiest of the single flowers: its petals overlap, which is good practice for children who are starting to stay inside smaller shapes.",
      },
      {
        heading: "Real flowers to compare",
        body:
          "Children enjoy coloring a flower they can find outside. Sunflowers are yellow with a dark middle, daisies are white with a yellow center, and tulips and roses grow in many colors, so there is no wrong answer. The garden page has all four together, plus a watering can, a bee and a butterfly to color.",
      },
    ],
    faq: [
      { q: "Are these flower coloring pages free?", a: "Yes. Every page and the full-set PDF download directly, with no account or email." },
      { q: "Which flowers are included?", a: "A sunflower, a daisy, tulips, a rose, mixed flowers with a butterfly, a garden with all of them, and a bouquet with roses, tulips, daisies and lilies." },
      { q: "Are these for kids or adults?", a: "They are drawn for children, sorted from easy to detailed. The bouquet and the garden are detailed enough for older kids and grown-ups who want a calmer page." },
    ],
    related: ["ballerina", "princess"],
    designs: [
      { slug: "sunflower", stem: "flower-sunflower", title: "Sunflower", level: "easy", alt: "One big sunflower with large petals and two leaves" },
      { slug: "daisy", stem: "flower-daisy", title: "Daisy", level: "easy", alt: "One big daisy with wide petals, a short stem and two leaves" },
      { slug: "tulips", stem: "flower-tulips", title: "Tulips", level: "medium", alt: "Three tulips in a clay flower pot" },
      { slug: "rose", stem: "flower-rose", title: "Rose", level: "medium", alt: "Single blooming rose with layered petals and leaves on a long stem" },
      { slug: "butterfly-and-flowers", stem: "flower-butterfly-and-flowers", title: "Butterfly and Flowers", level: "medium", alt: "Butterfly with patterned wings landing on a cluster of flowers" },
      { slug: "flower-garden", stem: "flower-flower-garden", title: "Flower Garden", level: "detailed", alt: "Flower garden with sunflowers, tulips, daisies and roses, a watering can, a bee and a butterfly" },
      { slug: "flower-bouquet", stem: "flower-flower-bouquet", title: "Flower Bouquet", level: "detailed", alt: "Bouquet of roses, tulips, daisies and lilies in a patterned vase" },
    ],
  },
  {
    id: "unicorn",
    hub: "unicorn-coloring-pages",
    keyword: "unicorn coloring pages",
    h1: "Unicorn Coloring Pages",
    metaTitle: "Unicorn Coloring Pages for Kids — Free Printable PDFs",
    description: "Free unicorn coloring pages for kids: a unicorn head, a baby unicorn, a rainbow unicorn, a unicorn cake, a pegasus, a magic forest and a unicorn family.",
    nav: "Unicorns",
    intro:
      "Seven free unicorn coloring pages, sorted from easy to detailed. The smiling unicorn head and the baby unicorn are big, simple shapes for preschoolers; the unicorn prancing over a rainbow, the unicorn birthday cake and the flying pegasus suit five- to eight-year-olds; the magical forest and the unicorn family under the moon are full scenes for older kids. Every page prints on one US Letter sheet, and the whole set comes as one PDF.",
    sections: [
      {
        heading: "Rainbows, cakes and a pegasus",
        body:
          "The rainbow unicorn is the page most children reach for first, because the rainbow has its own stripes to fill in any order they like. The unicorn cake is made for birthday parties: print one per guest and let everyone decorate their own cake. The pegasus is a winged horse without a horn, a good one for talking about the difference between a unicorn and a pegasus.",
      },
      {
        heading: "Mane, horn and stars",
        body:
          "Unicorn manes are long, flowing shapes split into strands, so they are good practice for coloring inside curved lines. Younger children can color the whole mane one color; older kids often give every strand its own color, like a rainbow. The stars and hearts around the pictures are small extra spaces for finishing touches.",
      },
    ],
    faq: [
      { q: "Are these unicorn coloring pages free?", a: "Yes. Every page and the full-set PDF download directly, with no account or email." },
      { q: "Which page is easiest for a toddler?", a: "The unicorn head and the baby unicorn: each is one big shape with thick lines and almost no background." },
      { q: "What is the difference between a unicorn and a pegasus?", a: "A unicorn is a horse with a single horn on its forehead; a pegasus is a horse with wings. Our pegasus page shows the wings and no horn." },
    ],
    related: ["princess", "dragon"],
    designs: [
      { slug: "unicorn-head", stem: "unicorn-unicorn-head", title: "Unicorn Head", level: "easy", alt: "Smiling unicorn head with a spiral horn and a flowing mane" },
      { slug: "baby-unicorn", stem: "unicorn-baby-unicorn", title: "Baby Unicorn", level: "easy", alt: "Baby unicorn with big eyes sitting on the grass" },
      { slug: "rainbow-unicorn", stem: "unicorn-rainbow-unicorn", title: "Rainbow Unicorn", level: "medium", alt: "Unicorn prancing over a rainbow between two clouds" },
      { slug: "unicorn-cake", stem: "unicorn-unicorn-cake", title: "Unicorn Cake", level: "medium", alt: "Unicorn birthday cake with a horn, ears and frosting flowers on a cake stand" },
      { slug: "pegasus", stem: "unicorn-pegasus", title: "Pegasus", level: "medium", alt: "Winged horse flying among clouds and stars" },
      { slug: "unicorn-forest", stem: "unicorn-unicorn-forest", title: "Unicorn in the Magic Forest", level: "detailed", alt: "Unicorn in a magical forest by a waterfall, with mushrooms, flowers and butterflies" },
      { slug: "unicorn-family", stem: "unicorn-unicorn-family", title: "Unicorn Family", level: "detailed", alt: "Mother unicorn and two foals in a flower meadow under the moon and stars, a castle on a far hill" },
    ],
  },
];

export const hubPath = (c: ThemeCollection) => `/kids/${c.hub}/`;
export const designPath = (c: ThemeCollection, d: Design) => `/kids/${(d.home ? byId(d.home) ?? c : c).hub}/${d.slug}/`;
/** Designs whose detail page lives in this collection (excludes cards borrowed from another hub). */
export const ownDesigns = (c: ThemeCollection) => c.designs.filter((d) => !d.home);
export const designFiles = (d: Design) => ({
  preview: `/printables/${d.stem}.webp`,
  png: `/printables/${d.stem}.png`,
  pdf: `/printables/${d.stem}.pdf`,
});
// Image-search wording (AI_AGENTS.md § Image search wording): alt
// text uses the words image searchers type — "coloring page", "for kids",
// "simple" (easy level only, so it stays true), "outline" — then what the
// picture shows.
const LOOK: Record<Level, string> = { easy: "simple ", medium: "", detailed: "detailed " };
export const designAlt = (d: Design) =>
  `${d.title} coloring page for kids, ${LOOK[d.level]}black-and-white outline: ${d.alt}`;
export const setPdf = (c: ThemeCollection) => `/printables/${c.hub}.pdf`;
/** Seasonal collection featured on the homepage — rotate: Thanksgiving until
 *  Nov 26, then Christmas, then Winter after Dec 25. */
export const featuredThemeId = "christmas";
export const byId = (id: string) => themeCollections.find((c) => c.id === id);
// imagemill exports 1024×1536 portrait for every design.
export const DESIGN_W = 1024;
export const DESIGN_H = 1536;
