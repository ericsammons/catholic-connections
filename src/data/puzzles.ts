import type { Puzzle } from "../types";

/**
 * Catholic Connections puzzle bank.
 * Add a new batch by appending objects with the next sequential ids.
 * Each puzzle must have four groups (tiers 0–3) of four unique tiles.
 */
export const PUZZLES: Puzzle[] = [
  {
    id: 1,
    groups: [
      {
        title: "The Four Evangelists",
        tier: 0,
        items: ["MATTHEW", "MARK", "LUKE", "JOHN"],
        note: "The Church receives four canonical Gospels, written by Matthew, Mark, Luke, and John.",
      },
      {
        title: "Titles of Mary in the Litany of Loreto",
        tier: 1,
        items: ["STELLA", "ROSA", "TURRIS", "JANUA"],
        note: "The Litany of Loreto hails Mary as Stella Maris, Rosa Mystica, Turris Davidica, and Janua Caeli.",
      },
      {
        title: "First four ecumenical councils",
        tier: 2,
        items: ["NICAEA", "CONSTANTINOPLE", "EPHESUS", "CHALCEDON"],
        note: "Nicaea, Constantinople, Ephesus, and Chalcedon defined the Church's faith in the Trinity and in Christ.",
      },
      {
        title: "___ Fathers",
        tier: 3,
        items: ["APOSTOLIC", "GREEK", "LATIN", "DESERT"],
        note: "The Church honors the Apostolic, Greek, Latin, and Desert Fathers as witnesses to the early faith.",
      },
    ],
  },
  {
    id: 2,
    groups: [
      {
        title: "Cardinal virtues",
        tier: 0,
        items: ["PRUDENCE", "JUSTICE", "FORTITUDE", "TEMPERANCE"],
        note: "Prudence, justice, fortitude, and temperance are the four cardinal virtues.",
      },
      {
        title: "Marks of the Church",
        tier: 1,
        items: ["ONE", "HOLY", "CATHOLIC", "APOSTOLIC"],
        note: "The Nicene Creed professes that the Church is one, holy, catholic, and apostolic.",
      },
      {
        title: "Gifts of the Holy Spirit",
        tier: 2,
        items: ["WISDOM", "COUNSEL", "KNOWLEDGE", "PIETY"],
        note: "Wisdom, counsel, knowledge, and piety are among the seven gifts of the Holy Spirit.",
      },
      {
        title: "Holy ___",
        tier: 3,
        items: ["SPIRIT", "WATER", "WEEK", "SEE"],
        note: "Catholics speak of the Holy Spirit, holy water, Holy Week, and the Holy See.",
      },
    ],
  },
  {
    id: 3,
    groups: [
      {
        title: "Great Western Doctors of the Church",
        tier: 0,
        items: ["AMBROSE", "JEROME", "AUGUSTINE", "GREGORY"],
        note: "Ambrose, Jerome, Augustine, and Gregory the Great are the four original Doctors of the West.",
      },
      {
        title: "Great Eastern Doctors of the Church",
        tier: 1,
        items: ["ATHANASIUS", "BASIL", "NAZIANZEN", "CHRYSOSTOM"],
        note: "Athanasius, Basil, Gregory Nazianzen, and John Chrysostom are the four great Eastern Doctors.",
      },
      {
        title: "Founders of religious orders",
        tier: 2,
        items: ["BENEDICT", "FRANCIS", "DOMINIC", "IGNATIUS"],
        note: "Benedict, Francis, Dominic, and Ignatius founded the Benedictines, Franciscans, Dominicans, and Jesuits.",
      },
      {
        title: "Saints named Francis",
        tier: 3,
        items: ["ASSISI", "DE SALES", "XAVIER", "SOLANUS"],
        note: "The Church honors St. Francis of Assisi, St. Francis de Sales, St. Francis Xavier, and St. Francis Solanus.",
      },
    ],
  },
  {
    id: 4,
    groups: [
      {
        title: "Chants of the Ordinary of the Mass",
        tier: 0,
        items: ["KYRIE", "GLORIA", "CREDO", "SANCTUS"],
        note: "The Ordinary of the Mass includes the Kyrie, Gloria, Credo, and Sanctus.",
      },
      {
        title: "Vessels and linens of the altar",
        tier: 1,
        items: ["CHALICE", "PATEN", "CIBORIUM", "PURIFICATOR"],
        note: "The chalice, paten, ciborium, and purificator are used in the celebration of the Eucharist.",
      },
      {
        title: "Principal liturgical colors",
        tier: 2,
        items: ["VIOLET", "GREEN", "WHITE", "RED"],
        note: "The Roman Rite uses violet, green, white, and red as its principal liturgical colors.",
      },
      {
        title: "___ Mass",
        tier: 3,
        items: ["HIGH", "LOW", "LATIN", "VOTIVE"],
        note: "Catholics speak of High Mass, Low Mass, the Latin Mass, and votive Masses.",
      },
    ],
  },
  {
    id: 5,
    groups: [
      {
        title: "Approved Marian apparition sites",
        tier: 0,
        items: ["LOURDES", "FATIMA", "GUADALUPE", "KNOCK"],
        note: "The Church has approved Marian apparitions at Lourdes, Fatima, Guadalupe, and Knock.",
      },
      {
        title: "Titles of the Blessed Virgin Mary",
        tier: 1,
        items: ["THEOTOKOS", "MEDIATRIX", "ADVOCATE", "QUEEN"],
        note: "Catholics honor Mary as Theotokos, Advocate, and Queen, and many invoke her as Mediatrix of graces.",
      },
      {
        title: "Marian prayers and hymns",
        tier: 2,
        items: ["AVE", "SALVE", "STABAT", "MAGNIFICAT"],
        note: "The Ave Maria, Salve Regina, Stabat Mater, and Magnificat are classic Marian prayers and hymns.",
      },
      {
        title: "Our Lady of ___",
        tier: 3,
        items: ["SORROWS", "CARMEL", "PILLAR", "RANSOM"],
        note: "The Church honors Our Lady of Sorrows, of Mount Carmel, of the Pillar, and of Ransom.",
      },
    ],
  },
  {
    id: 6,
    groups: [
      {
        title: "Deuterocanonical books",
        tier: 0,
        items: ["TOBIT", "JUDITH", "WISDOM", "SIRACH"],
        note: "Tobit, Judith, Wisdom, and Sirach are deuterocanonical books received in the Catholic canon.",
      },
      {
        title: "Major prophets",
        tier: 1,
        items: ["ISAIAH", "JEREMIAH", "EZEKIEL", "DANIEL"],
        note: "Isaiah, Jeremiah, Ezekiel, and Daniel are the four major prophets.",
      },
      {
        title: "Places of Gospel miracles",
        tier: 2,
        items: ["CANA", "NAIN", "BETHANY", "SILOAM"],
        note: "The Gospels record miracles at Cana, Nain, Bethany, and the pool of Siloam.",
      },
      {
        title: "Books named for a person",
        tier: 3,
        items: ["JOB", "RUTH", "JAMES", "JUDE"],
        note: "Job, Ruth, James, and Jude name both biblical persons and books of Sacred Scripture.",
      },
    ],
  },
  {
    id: 7,
    groups: [
      {
        title: "Ancient heresies",
        tier: 0,
        items: ["ARIANISM", "DOCETISM", "PELAGIANISM", "GNOSTICISM"],
        note: "The Church condemned Arianism, Docetism, Pelagianism, and Gnosticism as contrary to the faith.",
      },
      {
        title: "Words that guarded Catholic doctrine",
        tier: 1,
        items: ["HOMOOUSIOS", "THEOTOKOS", "FILIOQUE", "HYPOSTASIS"],
        note: "Homoousios, Theotokos, Filioque, and hypostasis became watchwords of orthodox Christology and Trinitarian faith.",
      },
      {
        title: "Champions of orthodoxy",
        tier: 2,
        items: ["ATHANASIUS", "CYRIL", "LEO", "MAXIMUS"],
        note: "Athanasius, Cyril of Alexandria, Leo the Great, and Maximus the Confessor defended the Catholic faith.",
      },
      {
        title: "Heresiarchs",
        tier: 3,
        items: ["ARIUS", "NESTORIUS", "PELAGIUS", "EUTYCHES"],
        note: "Arius, Nestorius, Pelagius, and Eutyches gave their names to errors condemned by the Church.",
      },
    ],
  },
  {
    id: 8,
    groups: [
      {
        title: "Catholic authors",
        tier: 0,
        items: ["CHESTERTON", "TOLKIEN", "WAUGH", "O'CONNOR"],
        note: "G. K. Chesterton, J. R. R. Tolkien, Evelyn Waugh, and Flannery O'Connor are beloved Catholic writers.",
      },
      {
        title: "Books by those authors",
        tier: 1,
        items: ["ORTHODOXY", "HOBBIT", "BRIDESHEAD", "WISE BLOOD"],
        note: "Orthodoxy, The Hobbit, Brideshead Revisited, and Wise Blood are landmarks of Catholic letters.",
      },
      {
        title: "Figures of the Divine Comedy",
        tier: 2,
        items: ["DANTE", "BEATRICE", "VIRGIL", "STATIUS"],
        note: "Dante journeys with Virgil and Statius, while Beatrice leads him toward the vision of God.",
      },
      {
        title: "___ of God",
        tier: 3,
        items: ["CITY", "MOTHER", "LAMB", "WORD"],
        note: "Catholics speak of the City of God, the Mother of God, the Lamb of God, and the Word of God.",
      },
    ],
  },
  {
    id: 9,
    groups: [
      {
        title: "First four popes",
        tier: 0,
        items: ["PETER", "LINUS", "CLETUS", "CLEMENT"],
        note: "The Roman Canon names Peter, Linus, Cletus, and Clement among the first bishops of Rome.",
      },
      {
        title: "Papal symbols",
        tier: 1,
        items: ["KEYS", "THRONE", "RING", "PALLIUM"],
        note: "The keys, throne, Fisherman's Ring, and pallium are classic signs of Petrine office.",
      },
      {
        title: "Papal residences",
        tier: 2,
        items: ["LATERAN", "VATICAN", "AVIGNON", "CASTEL"],
        note: "Popes have resided at the Lateran, the Vatican, Avignon, and Castel Gandolfo.",
      },
      {
        title: "Saints called the Great",
        tier: 3,
        items: ["LEO", "GREGORY", "ALBERT", "BASIL"],
        note: "The Church calls St. Leo, St. Gregory, St. Albert, and St. Basil the Great.",
      },
    ],
  },
  {
    id: 10,
    groups: [
      {
        title: "Proper chants of the Mass",
        tier: 0,
        items: ["INTROIT", "GRADUAL", "OFFERTORY", "COMMUNION"],
        note: "The Introit, Gradual, Offertory, and Communion chants belong to the Proper of the Mass.",
      },
      {
        title: "Priestly vestments",
        tier: 1,
        items: ["ALB", "AMICE", "CINCTURE", "CHASUBLE"],
        note: "The alb, amice, cincture, and chasuble are traditional vestments of a priest at Mass.",
      },
      {
        title: "Prayers of the Traditional Latin Mass",
        tier: 2,
        items: ["CONFITEOR", "LAVABO", "PLACEAT", "ITE"],
        note: "The Confiteor, Lavabo, Placeat tibi, and Ite missa est frame the Traditional Latin Mass.",
      },
      {
        title: "Roman ___",
        tier: 3,
        items: ["CANON", "RITE", "MISSAL", "CURIA"],
        note: "Catholics speak of the Roman Canon, the Roman Rite, the Roman Missal, and the Roman Curia.",
      },
    ],
  },
  {
    id: 11,
    groups: [
      {
        title: "Four of the seven sacraments",
        tier: 0,
        items: ["BAPTISM", "EUCHARIST", "PENANCE", "MARRIAGE"],
        note: "Baptism, the Eucharist, Penance, and Matrimony are four of the seven sacraments.",
      },
      {
        title: "Signs and places of those sacraments",
        tier: 1,
        items: ["FONT", "CHALICE", "STOLE", "RING"],
        note: "The font, chalice, stole, and wedding ring are familiar signs of sacramental life.",
      },
      {
        title: "Sacramental elements",
        tier: 2,
        items: ["WATER", "OIL", "BREAD", "WINE"],
        note: "Water, oil, bread, and wine are the principal material elements used in the sacraments.",
      },
      {
        title: "What a valid sacrament requires",
        tier: 3,
        items: ["MATTER", "FORM", "MINISTER", "INTENTION"],
        note: "A sacrament is conferred through its proper matter, form, minister, and the required intention.",
      },
    ],
  },
  {
    id: 12,
    groups: [
      {
        title: "Major religious orders",
        tier: 0,
        items: ["BENEDICTINE", "FRANCISCAN", "DOMINICAN", "JESUIT"],
        note: "Benedictines, Franciscans, Dominicans, and Jesuits are among the Church's best-known religious orders.",
      },
      {
        title: "Forms of consecrated life",
        tier: 1,
        items: ["MONK", "FRIAR", "NUN", "OBLATE"],
        note: "Monks, friars, nuns, and oblates live distinct forms of Catholic consecrated or associated life.",
      },
      {
        title: "Hometowns of founders",
        tier: 2,
        items: ["SUBIACO", "ASSISI", "CALERUEGA", "LOYOLA"],
        note: "Benedict is linked with Subiaco, Francis with Assisi, Dominic with Caleruega, and Ignatius with Loyola.",
      },
      {
        title: "Colors of the friars",
        tier: 3,
        items: ["BLACK", "GREY", "WHITE", "BROWN"],
        note: "Dominicans are Blackfriars, Franciscans Greyfriars, Carmelites Whitefriars, and many Franciscans wear brown.",
      },
    ],
  },
  {
    id: 13,
    groups: [
      {
        title: "Ecumenical councils",
        tier: 0,
        items: ["NICAEA", "LYONS", "FLORENCE", "TRENT"],
        note: "Nicaea, Lyons, Florence, and Trent are among the twenty-one ecumenical councils recognized by the Church.",
      },
      {
        title: "Acts of a council",
        tier: 1,
        items: ["ANATHEMA", "CANON", "DECREE", "CREED"],
        note: "Councils issue canons, decrees, and creeds, and may pronounce anathema against obstinate error.",
      },
      {
        title: "Figures of the Reformation revolt",
        tier: 2,
        items: ["LUTHER", "CALVIN", "ZWINGLI", "HENRY"],
        note: "Luther, Calvin, Zwingli, and Henry VIII led revolts that the Council of Trent answered.",
      },
      {
        title: "___ Reform",
        tier: 3,
        items: ["CAROLINGIAN", "CLUNIAC", "GREGORIAN", "CATHOLIC"],
        note: "Historians speak of the Carolingian, Cluniac, Gregorian, and Catholic Reforms.",
      },
    ],
  },
  {
    id: 14,
    groups: [
      {
        title: "Women Doctors of the Church",
        tier: 0,
        items: ["TERESA", "CATHERINE", "THERESE", "HILDEGARD"],
        note: "Teresa of Ávila, Catherine of Siena, Thérèse of Lisieux, and Hildegard of Bingen are Doctors of the Church.",
      },
      {
        title: "Cities of those Doctors",
        tier: 1,
        items: ["AVILA", "SIENA", "LISIEUX", "BINGEN"],
        note: "These Doctors are linked with Ávila, Siena, Lisieux, and Bingen.",
      },
      {
        title: "Their best-known writings",
        tier: 2,
        items: ["CASTLE", "DIALOGUE", "SOUL", "SCIVIAS"],
        note: "The Interior Castle, the Dialogue, Story of a Soul, and Scivias are their classic works.",
      },
      {
        title: "Other beloved women saints",
        tier: 3,
        items: ["JOAN", "BERNADETTE", "KATERI", "CABRINI"],
        note: "Joan of Arc, Bernadette Soubirous, Kateri Tekakwitha, and Frances Cabrini are widely venerated women saints.",
      },
    ],
  },
  {
    id: 15,
    groups: [
      {
        title: "The Holy Trinity",
        tier: 0,
        items: ["FATHER", "SON", "SPIRIT", "TRINITY"],
        note: "The Church baptizes in the name of the Father, and of the Son, and of the Holy Spirit, one Trinity.",
      },
      {
        title: "Mysteries of Christ's life",
        tier: 1,
        items: ["INCARNATE", "CRUCIFIED", "RISEN", "ASCENDED"],
        note: "Christ was incarnate, crucified, risen, and ascended, as the Creed professes.",
      },
      {
        title: "Witnesses Catholics consult",
        tier: 2,
        items: ["BIBLE", "CREED", "COUNCIL", "FATHERS"],
        note: "Catholics receive the faith through Scripture, the Creed, the councils, and the Fathers of the Church.",
      },
      {
        title: "Creeds of the Church",
        tier: 3,
        items: ["APOSTLES", "NICENE", "ATHANASIAN", "TRIDENTINE"],
        note: "The Apostles', Nicene, Athanasian, and Tridentine Creeds have professed the Catholic faith.",
      },
    ],
  },
  {
    id: 16,
    groups: [
      {
        title: "Forms of sacred art",
        tier: 0,
        items: ["ICON", "FRESCO", "MOSAIC", "STATUE"],
        note: "Icons, frescoes, mosaics, and statues have long served Catholic worship and catechesis.",
      },
      {
        title: "Styles of church architecture",
        tier: 1,
        items: ["BYZANTINE", "ROMANESQUE", "GOTHIC", "BAROQUE"],
        note: "Byzantine, Romanesque, Gothic, and Baroque churches mark great ages of Catholic building.",
      },
      {
        title: "Catholic artists",
        tier: 2,
        items: ["GIOTTO", "ANGELICO", "MICHELANGELO", "CARAVAGGIO"],
        note: "Giotto, Fra Angelico, Michelangelo, and Caravaggio gave the Church some of her greatest images.",
      },
      {
        title: "Famous chapels",
        tier: 3,
        items: ["SISTINE", "SCROVEGNI", "PALATINE", "MEDICI"],
        note: "The Sistine, Scrovegni, Palatine, and Medici Chapels are landmarks of Christian art.",
      },
    ],
  },
  {
    id: 17,
    groups: [
      {
        title: "Latin words of Catholic life",
        tier: 0,
        items: ["PAX", "LUX", "VERBUM", "CRUX"],
        note: "Pax, lux, Verbum, and crux — peace, light, Word, and cross — recur throughout Catholic prayer.",
      },
      {
        title: "Latin genitives in holy names",
        tier: 1,
        items: ["DEI", "CHRISTI", "MARIAE", "PETRI"],
        note: "Dei, Christi, Mariae, and Petri appear in titles such as Agnus Dei and Vicarius Christi.",
      },
      {
        title: "Christograms and inscriptions",
        tier: 2,
        items: ["INRI", "IHS", "CHI", "RHO"],
        note: "INRI, IHS, and the Chi-Rho are ancient Christian signs of Jesus Christ.",
      },
      {
        title: "___ Christi",
        tier: 3,
        items: ["CORPUS", "MILES", "VICARIUS", "IMITATIO"],
        note: "Corpus Christi, miles Christi, Vicarius Christi, and Imitatio Christi are classic Catholic phrases.",
      },
    ],
  },
  {
    id: 18,
    groups: [
      {
        title: "Great pilgrimage cities",
        tier: 0,
        items: ["ROME", "JERUSALEM", "SANTIAGO", "CZESTOCHOWA"],
        note: "Rome, Jerusalem, Santiago de Compostela, and Częstochowa are great Catholic pilgrimage cities.",
      },
      {
        title: "Dedicatees of Rome's major basilicas",
        tier: 1,
        items: ["PETER", "PAUL", "MARY", "JOHN"],
        note: "Rome's major basilicas are dedicated to St. Peter, St. Paul, St. Mary Major, and St. John Lateran.",
      },
      {
        title: "Holy Land places",
        tier: 2,
        items: ["NAZARETH", "BETHLEHEM", "GALILEE", "JORDAN"],
        note: "Nazareth, Bethlehem, Galilee, and the Jordan River are central to the geography of salvation.",
      },
      {
        title: "Places of venerated cloth images",
        tier: 3,
        items: ["TURIN", "MANOPPELLO", "OVIEDO", "GUADALUPE"],
        note: "Catholics venerate the Shroud of Turin, the Face of Manoppello, the Sudarium of Oviedo, and the tilma of Guadalupe.",
      },
    ],
  },
  {
    id: 19,
    groups: [
      {
        title: "Patriarchs of Israel",
        tier: 0,
        items: ["ADAM", "NOAH", "ABRAHAM", "MOSES"],
        note: "Adam, Noah, Abraham, and Moses stand at the head of salvation history.",
      },
      {
        title: "Fathers and kings of Israel",
        tier: 1,
        items: ["ISAAC", "JACOB", "JOSEPH", "DAVID"],
        note: "Isaac, Jacob, Joseph, and David carry the covenant story toward the Messiah.",
      },
      {
        title: "Old Testament types",
        tier: 2,
        items: ["ARK", "MANNA", "BRONZE", "LAMB"],
        note: "The ark, manna, the bronze serpent, and the Passover lamb are classic types of Christ and the sacraments.",
      },
      {
        title: "Matriarchs of Israel",
        tier: 3,
        items: ["SARAH", "REBEKAH", "RACHEL", "LEAH"],
        note: "Sarah, Rebekah, Rachel, and Leah are the great matriarchs of Israel.",
      },
    ],
  },
  {
    id: 20,
    groups: [
      {
        title: "Fishermen among the apostles",
        tier: 0,
        items: ["PETER", "ANDREW", "JAMES", "JOHN"],
        note: "Peter, Andrew, James, and John were fishermen whom Christ called from the Sea of Galilee.",
      },
      {
        title: "Towns of Galilee",
        tier: 1,
        items: ["BETHSAIDA", "CAPERNAUM", "CANA", "NAZARETH"],
        note: "Bethsaida, Capernaum, Cana, and Nazareth are towns of Galilee named in the Gospels.",
      },
      {
        title: "Places of the Passion",
        tier: 2,
        items: ["EMMAUS", "GOLGOTHA", "GETHSEMANE", "KIDRON"],
        note: "Gethsemane, the Kidron, Golgotha, and Emmaus mark the Passion and the first Easter.",
      },
      {
        title: "Men named Judas in Scripture",
        tier: 3,
        items: ["ISCARIOT", "MACCABEUS", "BARSABBAS", "GALILEAN"],
        note: "Scripture names Judas Iscariot, Judas Maccabeus, Judas Barsabbas, and Judas the Galilean.",
      },
    ],
  },
  {
    id: 21,
    groups: [
      {
        title: "Themes of the Advent wreath",
        tier: 0,
        items: ["HOPE", "PEACE", "JOY", "LOVE"],
        note: "The Advent wreath is often prayed with the themes of hope, peace, joy, and love.",
      },
      {
        title: "Advent O Antiphons",
        tier: 1,
        items: ["EMMANUEL", "ORIENS", "REX", "RADIX"],
        note: "O Emmanuel, O Oriens, O Rex Gentium, and O Radix Jesse are among the Advent O Antiphons.",
      },
      {
        title: "Signs of Christmas",
        tier: 2,
        items: ["CRECHE", "STAR", "MAGI", "ANGELS"],
        note: "The crèche, the star, the Magi, and the angels belong to the Church's Christmas proclamation.",
      },
      {
        title: "Christmas Masses of the Roman Missal",
        tier: 3,
        items: ["VIGIL", "NIGHT", "DAWN", "DAY"],
        note: "The Roman Missal provides Christmas Masses of the Vigil, Night, Dawn, and Day.",
      },
    ],
  },
  {
    id: 22,
    groups: [
      {
        title: "Lenten practices",
        tier: 0,
        items: ["ASHES", "FASTING", "ALMSGIVING", "PRAYER"],
        note: "Ashes, fasting, almsgiving, and prayer mark the Church's observance of Lent.",
      },
      {
        title: "Signs of the Easter Vigil",
        tier: 1,
        items: ["EXSULTET", "FIRE", "WATER", "CANDLE"],
        note: "The Exsultet, the new fire, baptismal water, and the paschal candle lead the Church into Easter.",
      },
      {
        title: "Passiontide customs",
        tier: 2,
        items: ["STATIONS", "VEILING", "PASSION", "TENEBRAE"],
        note: "Stations of the Cross, the veiling of images, Passion readings, and Tenebrae belong to Passiontide.",
      },
      {
        title: "Holy ___",
        tier: 3,
        items: ["THURSDAY", "SATURDAY", "WEEK", "NAME"],
        note: "Catholics keep Holy Thursday, Holy Saturday, Holy Week, and the Holy Name of Jesus.",
      },
    ],
  },
  {
    id: 23,
    groups: [
      {
        title: "Higher angelic choirs",
        tier: 0,
        items: ["SERAPHIM", "CHERUBIM", "THRONES", "DOMINIONS"],
        note: "Seraphim, Cherubim, Thrones, and Dominions are among the nine choirs of angels.",
      },
      {
        title: "Angels Catholics invoke",
        tier: 1,
        items: ["MICHAEL", "GABRIEL", "RAPHAEL", "GUARDIAN"],
        note: "The Church invokes St. Michael, St. Gabriel, St. Raphael, and the Guardian Angels.",
      },
      {
        title: "Figures from the Book of Tobit",
        tier: 2,
        items: ["TOBIAS", "SARA", "RAGUEL", "ASMODEUS"],
        note: "Tobias, Sara, Raguel, and the demon Asmodeus appear in the deuterocanonical Book of Tobit.",
      },
      {
        title: "Names of the enemy",
        tier: 3,
        items: ["LUCIFER", "SATAN", "DEVIL", "BEELZEBUL"],
        note: "Scripture and Tradition name the fallen angel Lucifer, Satan, the Devil, and Beelzebul.",
      },
    ],
  },
  {
    id: 24,
    groups: [
      {
        title: "Popes of the modern crisis",
        tier: 0,
        items: ["PIUS IX", "LEO XIII", "PIUS X", "PIUS XI"],
        note: "Pius IX, Leo XIII, Pius X, and Pius XI guided the Church through revolution, modernism, and world war.",
      },
      {
        title: "Papal encyclicals, by first word",
        tier: 1,
        items: ["RERUM", "PACEM", "HUMANAE", "VERITATIS"],
        note: "Rerum Novarum, Pacem in Terris, Humanae Vitae, and Veritatis Splendor are landmark encyclicals.",
      },
      {
        title: "Popes of reforming councils",
        tier: 2,
        items: ["PAUL III", "PIUS IV", "JOHN XXIII", "PAUL VI"],
        note: "Paul III opened Trent, Pius IV closed it, John XXIII opened Vatican II, and Paul VI closed it.",
      },
      {
        title: "Signs a pope has been elected",
        tier: 3,
        items: ["WHITE", "SMOKE", "HABEMUS", "BALCONY"],
        note: "White smoke, the Habemus Papam, and the balcony appearance announce that the Church has a pope.",
      },
    ],
  },
  {
    id: 25,
    groups: [
      {
        title: "Western saints of sacred learning",
        tier: 0,
        items: ["AUGUSTINE", "AQUINAS", "ANSELM", "BEDE"],
        note: "Augustine, Thomas Aquinas, Anselm, and Bede are Doctors or classic teachers of the Western Church.",
      },
      {
        title: "Their famous writings",
        tier: 1,
        items: ["CONFESSIONS", "SUMMA", "PROSLOGION", "HISTORY"],
        note: "The Confessions, the Summa, the Proslogion, and Bede's Ecclesiastical History shaped Catholic thought.",
      },
      {
        title: "Places linked with those saints",
        tier: 2,
        items: ["HIPPO", "AQUINO", "AOSTA", "JARROW"],
        note: "Augustine was bishop of Hippo, Aquinas came from Aquino, Anselm from Aosta, and Bede from Jarrow.",
      },
      {
        title: "Traditional titles of Doctors",
        tier: 3,
        items: ["GRACE", "ANGELIC", "SERAPHIC", "MELLIFLUOUS"],
        note: "Tradition styles Augustine the Doctor of Grace, Thomas the Angelic Doctor, Bonaventure the Seraphic Doctor, and Bernard the Mellifluous Doctor.",
      },
    ],
  },
  {
    id: 26,
    groups: [
      {
        title: "Themes of the first commandments",
        tier: 0,
        items: ["GOD", "NAME", "SABBATH", "PARENTS"],
        note: "In the Catholic numbering, the first commandments concern God, His Name, the Sabbath, and parents.",
      },
      {
        title: "Sins forbidden by the commandments",
        tier: 1,
        items: ["KILLING", "ADULTERY", "THEFT", "LYING"],
        note: "The commandments forbid killing, adultery, theft, and false witness.",
      },
      {
        title: "The Beatitudes",
        tier: 2,
        items: ["POOR", "MEEK", "MERCIFUL", "PEACEMAKERS"],
        note: "Christ blesses the poor in spirit, the meek, the merciful, and the peacemakers.",
      },
      {
        title: "___ sin",
        tier: 3,
        items: ["ORIGINAL", "MORTAL", "VENIAL", "ACTUAL"],
        note: "Catholic moral theology distinguishes original, mortal, venial, and actual sin.",
      },
    ],
  },
  {
    id: 27,
    groups: [
      {
        title: "Hours of the Divine Office",
        tier: 0,
        items: ["LAUDS", "VESPERS", "COMPLINE", "MATINS"],
        note: "Lauds, Vespers, Compline, and Matins are hours of the Church's Divine Office.",
      },
      {
        title: "Marian sacramentals",
        tier: 1,
        items: ["ROSARY", "CHAPLET", "SCAPULAR", "MEDAL"],
        note: "The Rosary, chaplets, the scapular, and the Miraculous Medal are beloved Marian sacramentals.",
      },
      {
        title: "Steps of lectio divina",
        tier: 2,
        items: ["LECTIO", "MEDITATIO", "ORATIO", "CONTEMPLATIO"],
        note: "Lectio divina proceeds through lectio, meditatio, oratio, and contemplatio.",
      },
      {
        title: "Mysteries of the Rosary",
        tier: 3,
        items: ["JOYFUL", "SORROWFUL", "GLORIOUS", "LUMINOUS"],
        note: "The Rosary is prayed with the Joyful, Sorrowful, Glorious, and Luminous Mysteries.",
      },
    ],
  },
  {
    id: 28,
    groups: [
      {
        title: "Saints of the United States",
        tier: 0,
        items: ["SETON", "NEUMANN", "KATERI", "CABRINI"],
        note: "Elizabeth Ann Seton, John Neumann, Kateri Tekakwitha, and Frances Cabrini are saints of the American Church.",
      },
      {
        title: "Places of American Catholicism",
        tier: 1,
        items: ["BALTIMORE", "PHILADELPHIA", "NEW YORK", "MARYLAND"],
        note: "Maryland, Baltimore, Philadelphia, and New York were formative centers of American Catholic life.",
      },
      {
        title: "American bishops",
        tier: 2,
        items: ["CARROLL", "ENGLAND", "IRELAND", "GIBBONS"],
        note: "John Carroll, John England, John Ireland, and James Gibbons were leading American bishops.",
      },
      {
        title: "Modern American Catholic voices",
        tier: 3,
        items: ["PERCY", "DAY", "MERTON", "SHEEN"],
        note: "Walker Percy, Dorothy Day, Thomas Merton, and Fulton Sheen shaped modern American Catholic letters and preaching.",
      },
    ],
  },
  {
    id: 29,
    groups: [
      {
        title: "Parts of a church building",
        tier: 0,
        items: ["NAVE", "APSE", "TRANSEPT", "NARTHEX"],
        note: "The nave, apse, transept, and narthex are classic parts of a church building.",
      },
      {
        title: "Furnishings of the sanctuary",
        tier: 1,
        items: ["PULPIT", "AMBO", "ALTAR", "RAIL"],
        note: "The pulpit, ambo, altar, and communion rail furnish the Catholic sanctuary.",
      },
      {
        title: "Windows of a church",
        tier: 2,
        items: ["ROSE", "LANCET", "OCULUS", "CLERESTORY"],
        note: "Rose windows, lancets, oculi, and the clerestory fill a church with ordered light.",
      },
      {
        title: "Features of Gothic churches",
        tier: 3,
        items: ["SPIRE", "VAULT", "BUTTRESS", "GARGOYLE"],
        note: "Gothic churches are known for the spire, vault, buttress, and gargoyle.",
      },
    ],
  },
  {
    id: 30,
    groups: [
      {
        title: "Christian symbols",
        tier: 0,
        items: ["CROSS", "FISH", "LAMB", "DOVE"],
        note: "The cross, fish, lamb, and dove are ancient Christian symbols of Christ and the Holy Spirit.",
      },
      {
        title: "Titles and signs of Christ",
        tier: 1,
        items: ["ALPHA", "OMEGA", "IHS", "INRI"],
        note: "Alpha and Omega, IHS, and INRI are titles and inscriptions of Jesus Christ.",
      },
      {
        title: "Pillars of the apostolic Church",
        tier: 2,
        items: ["PETER", "PAUL", "JOHN", "JAMES"],
        note: "Peter, Paul, John, and James stand as pillars of the apostolic Church.",
      },
      {
        title: "Images of the Church",
        tier: 3,
        items: ["MOTHER", "BRIDE", "BODY", "TEMPLE"],
        note: "Scripture and Tradition call the Church Mother, Bride, Body of Christ, and Temple of the Spirit.",
      },
    ],
  },
];

export function getPuzzleById(id: number): Puzzle | undefined {
  return PUZZLES.find((puzzle) => puzzle.id === id);
}

export function allTiles(puzzle: Puzzle): string[] {
  return puzzle.groups.flatMap((group) => group.items);
}
