const quizQuestions = [
  // ================= CHAPTER 1 =================
  // Verbs
  { chapter: 1, category: "Verb", type: "V1", indonesian: "Menyikat", english: "brush" },
  { chapter: 1, category: "Verb", type: "V2", indonesian: "Menyikat", english: "brushed" },
  { chapter: 1, category: "Verb", type: "V3", indonesian: "Menyikat", english: "brushed" },
  { chapter: 1, category: "Verb", type: "Ving", indonesian: "Menyikat", english: "brushing" },
  
  { chapter: 1, category: "Verb", type: "V1", indonesian: "Menyikat gigi", english: "brush teeth" },
  { chapter: 1, category: "Verb", type: "V2", indonesian: "Menyikat gigi", english: "brushed teeth" },
  { chapter: 1, category: "Verb", type: "V3", indonesian: "Menyikat gigi", english: "brushed teeth" },
  { chapter: 1, category: "Verb", type: "Ving", indonesian: "Menyikat gigi", english: "brushing teeth" },
  
  { chapter: 1, category: "Verb", type: "V1", indonesian: "Mencuci", english: "wash" },
  { chapter: 1, category: "Verb", type: "V2", indonesian: "Mencuci", english: "washed" },
  { chapter: 1, category: "Verb", type: "V3", indonesian: "Mencuci", english: "washed" },
  { chapter: 1, category: "Verb", type: "Ving", indonesian: "Mencuci", english: "washing" },
  
  { chapter: 1, category: "Verb", type: "V1", indonesian: "Mencuci rambut", english: "wash hair" },
  { chapter: 1, category: "Verb", type: "V2", indonesian: "Mencuci rambut", english: "washed hair" },
  { chapter: 1, category: "Verb", type: "V3", indonesian: "Mencuci rambut", english: "washed hair" },
  { chapter: 1, category: "Verb", type: "Ving", indonesian: "Mencuci rambut", english: "washing hair" },
  
  { chapter: 1, category: "Verb", type: "V1", indonesian: "Membasuh muka", english: "wash face" },
  { chapter: 1, category: "Verb", type: "V2", indonesian: "Membasuh muka", english: "washed face" },
  { chapter: 1, category: "Verb", type: "V3", indonesian: "Membasuh muka", english: "washed face" },
  { chapter: 1, category: "Verb", type: "Ving", indonesian: "Membasuh muka", english: "washing face" },
  
  { chapter: 1, category: "Verb", type: "V1", indonesian: "Menguras", english: "drain" },
  { chapter: 1, category: "Verb", type: "V2", indonesian: "Menguras", english: "drained" },
  { chapter: 1, category: "Verb", type: "V3", indonesian: "Menguras", english: "drained" },
  { chapter: 1, category: "Verb", type: "Ving", indonesian: "Menguras", english: "draining" },
  
  { chapter: 1, category: "Verb", type: "V1", indonesian: "Berpakaian", english: "get dressed" },
  { chapter: 1, category: "Verb", type: "V2", indonesian: "Berpakaian", english: "got dressed" },
  { chapter: 1, category: "Verb", type: "V3", indonesian: "Berpakaian", english: "got dressed" },
  { chapter: 1, category: "Verb", type: "Ving", indonesian: "Berpakaian", english: "getting dressed" },
  
  { chapter: 1, category: "Verb", type: "V1", indonesian: "Mandi", english: "take a bath" },
  { chapter: 1, category: "Verb", type: "V2", indonesian: "Mandi", english: "took a bath" },
  { chapter: 1, category: "Verb", type: "V3", indonesian: "Mandi", english: "taken a bath" },
  { chapter: 1, category: "Verb", type: "Ving", indonesian: "Mandi", english: "taking a bath" },
  
  { chapter: 1, category: "Verb", type: "V1", indonesian: "BAK", english: "take a leak" },
  { chapter: 1, category: "Verb", type: "V2", indonesian: "BAK", english: "took a leak" },
  { chapter: 1, category: "Verb", type: "V3", indonesian: "BAK", english: "taken a leak" },
  { chapter: 1, category: "Verb", type: "Ving", indonesian: "BAK", english: "taking a leak" },
  
  { chapter: 1, category: "Verb", type: "V1", indonesian: "BAB", english: "take a dump" },
  { chapter: 1, category: "Verb", type: "V2", indonesian: "BAB", english: "took a dump" },
  { chapter: 1, category: "Verb", type: "V3", indonesian: "BAB", english: "taken a dump" },
  { chapter: 1, category: "Verb", type: "Ving", indonesian: "BAB", english: "taking a dump" },
  
  // Nouns
  { chapter: 1, category: "Noun", type: "Noun", indonesian: "Kamar kecil", english: "restroom" },
  { chapter: 1, category: "Noun", type: "Noun", indonesian: "Pakaian kotor", english: "laundry" },
  { chapter: 1, category: "Noun", type: "Noun", indonesian: "Bak mandi", english: "bathtub" },
  { chapter: 1, category: "Noun", type: "Noun", indonesian: "Sikat gigi", english: "toothbrush" },
  { chapter: 1, category: "Noun", type: "Noun", indonesian: "Kebersihan", english: "cleanliness" },
  
  // Adjectives
  { chapter: 1, category: "Adjective", type: "Adj", indonesian: "Malas", english: "lazy" },
  { chapter: 1, category: "Adjective", type: "Adj", indonesian: "Bau", english: "smelly" },
  { chapter: 1, category: "Adjective", type: "Adj", indonesian: "Harum", english: "fragrant" },
  { chapter: 1, category: "Adjective", type: "Adj", indonesian: "Kotor", english: "dirty" },
  { chapter: 1, category: "Adjective", type: "Adj", indonesian: "Kosong", english: "empty" },
  
  // Adverbs
  { chapter: 1, category: "Adverb", type: "Adv", indonesian: "Sekarang", english: "now" },
  { chapter: 1, category: "Adverb", type: "Adv", indonesian: "Besok", english: "tomorrow" },
  { chapter: 1, category: "Adverb", type: "Adv", indonesian: "Kemarin", english: "yesterday" },
  { chapter: 1, category: "Adverb", type: "Adv", indonesian: "Hari ini", english: "today" },
  { chapter: 1, category: "Adverb", type: "Adv", indonesian: "Malam ini", english: "tonight" },

  // ================= CHAPTER 2 =================
  // Verbs
  { chapter: 2, category: "Verb", type: "V1", indonesian: "Tidur", english: "sleep" },
  { chapter: 2, category: "Verb", type: "V2", indonesian: "Tidur", english: "slept" },
  { chapter: 2, category: "Verb", type: "V3", indonesian: "Tidur", english: "slept" },
  { chapter: 2, category: "Verb", type: "Ving", indonesian: "Tidur", english: "sleeping" },
  
  { chapter: 2, category: "Verb", type: "V1", indonesian: "Tidur siang", english: "take a nap" },
  { chapter: 2, category: "Verb", type: "V2", indonesian: "Tidur siang", english: "took a nap" },
  { chapter: 2, category: "Verb", type: "V3", indonesian: "Tidur siang", english: "taken a nap" },
  { chapter: 2, category: "Verb", type: "Ving", indonesian: "Tidur siang", english: "taking a nap" },
  
  { chapter: 2, category: "Verb", type: "V1", indonesian: "Istirahat", english: "take a rest" },
  { chapter: 2, category: "Verb", type: "V2", indonesian: "Istirahat", english: "took a rest" },
  { chapter: 2, category: "Verb", type: "V3", indonesian: "Istirahat", english: "taken a rest" },
  { chapter: 2, category: "Verb", type: "Ving", indonesian: "Istirahat", english: "taking a rest" },
  
  { chapter: 2, category: "Verb", type: "V1", indonesian: "Bermimpi", english: "dream" },
  { chapter: 2, category: "Verb", type: "V2", indonesian: "Bermimpi", english: "dreamt" },
  { chapter: 2, category: "Verb", type: "V3", indonesian: "Bermimpi", english: "dreamt" },
  { chapter: 2, category: "Verb", type: "Ving", indonesian: "Bermimpi", english: "dreaming" },
  
  { chapter: 2, category: "Verb", type: "V1", indonesian: "Bangun", english: "wake up" },
  { chapter: 2, category: "Verb", type: "V2", indonesian: "Bangun", english: "woke up" },
  { chapter: 2, category: "Verb", type: "V3", indonesian: "Bangun", english: "woken up" },
  { chapter: 2, category: "Verb", type: "Ving", indonesian: "Bangun", english: "waking up" },
  
  { chapter: 2, category: "Verb", type: "V1", indonesian: "Merapikan", english: "tidy up" },
  { chapter: 2, category: "Verb", type: "V2", indonesian: "Merapikan", english: "tidied up" },
  { chapter: 2, category: "Verb", type: "V3", indonesian: "Merapikan", english: "tidied up" },
  { chapter: 2, category: "Verb", type: "Ving", indonesian: "Merapikan", english: "tidying up" },
  
  { chapter: 2, category: "Verb", type: "V1", indonesian: "Menyisir rambut", english: "comb hair" },
  { chapter: 2, category: "Verb", type: "V2", indonesian: "Menyisir rambut", english: "combed hair" },
  { chapter: 2, category: "Verb", type: "V3", indonesian: "Menyisir rambut", english: "combed hair" },
  { chapter: 2, category: "Verb", type: "Ving", indonesian: "Menyisir rambut", english: "combing hair" },
  
  { chapter: 2, category: "Verb", type: "V1", indonesian: "Berdandan", english: "make up" },
  { chapter: 2, category: "Verb", type: "V2", indonesian: "Berdandan", english: "made up" },
  { chapter: 2, category: "Verb", type: "V3", indonesian: "Berdandan", english: "made up" },
  { chapter: 2, category: "Verb", type: "Ving", indonesian: "Berdandan", english: "making up" },
  
  { chapter: 2, category: "Verb", type: "V1", indonesian: "Melipat", english: "fold" },
  { chapter: 2, category: "Verb", type: "V2", indonesian: "Melipat", english: "folded" },
  { chapter: 2, category: "Verb", type: "V3", indonesian: "Melipat", english: "folded" },
  { chapter: 2, category: "Verb", type: "Ving", indonesian: "Melipat", english: "folding" },
  
  { chapter: 2, category: "Verb", type: "V1", indonesian: "Mengganti", english: "change" },
  { chapter: 2, category: "Verb", type: "V2", indonesian: "Mengganti", english: "changed" },
  { chapter: 2, category: "Verb", type: "V3", indonesian: "Mengganti", english: "changed" },
  { chapter: 2, category: "Verb", type: "Ving", indonesian: "Mengganti", english: "changing" },
  
  // Nouns
  { chapter: 2, category: "Noun", type: "Noun", indonesian: "Prioritas", english: "priority" },
  { chapter: 2, category: "Noun", type: "Noun", indonesian: "Prestasi", english: "achievement" },
  { chapter: 2, category: "Noun", type: "Noun", indonesian: "Perubahan", english: "change" },
  { chapter: 2, category: "Noun", type: "Noun", indonesian: "Urusan", english: "business" },
  { chapter: 2, category: "Noun", type: "Noun", indonesian: "Disiplin", english: "discipline" },
  
  // Adjectives
  { chapter: 2, category: "Adjective", type: "Adj", indonesian: "Ngantuk", english: "sleepy" },
  { chapter: 2, category: "Adjective", type: "Adj", indonesian: "Lelah", english: "tired" },
  { chapter: 2, category: "Adjective", type: "Adj", indonesian: "Cukup", english: "enough" },
  { chapter: 2, category: "Adjective", type: "Adj", indonesian: "Nyaman", english: "comfortable" },
  { chapter: 2, category: "Adjective", type: "Adj", indonesian: "Rapi", english: "neat" },
  
  // Adverbs
  { chapter: 2, category: "Adverb", type: "Adv", indonesian: "Selalu", english: "always" },
  { chapter: 2, category: "Adverb", type: "Adv", indonesian: "Biasanya", english: "usually" },
  { chapter: 2, category: "Adverb", type: "Adv", indonesian: "Sering", english: "often" },
  { chapter: 2, category: "Adverb", type: "Adv", indonesian: "Kadang-kadang", english: "sometimes" },
  { chapter: 2, category: "Adverb", type: "Adv", indonesian: "Tidak pernah", english: "never" },

  // ================= CHAPTER 3 =================
  // Verbs
  { chapter: 3, category: "Verb", type: "V1", indonesian: "Membuat", english: "make" },
  { chapter: 3, category: "Verb", type: "V2", indonesian: "Membuat", english: "made" },
  { chapter: 3, category: "Verb", type: "V3", indonesian: "Membuat", english: "made" },
  { chapter: 3, category: "Verb", type: "Ving", indonesian: "Membuat", english: "making" },
  
  { chapter: 3, category: "Verb", type: "V1", indonesian: "Menyalakan", english: "light" },
  { chapter: 3, category: "Verb", type: "V2", indonesian: "Menyalakan", english: "lit" },
  { chapter: 3, category: "Verb", type: "V3", indonesian: "Menyalakan", english: "lit" },
  { chapter: 3, category: "Verb", type: "Ving", indonesian: "Menyalakan", english: "lighting" },
  
  { chapter: 3, category: "Verb", type: "V1", indonesian: "Memasak", english: "cook" },
  { chapter: 3, category: "Verb", type: "V2", indonesian: "Memasak", english: "cooked" },
  { chapter: 3, category: "Verb", type: "V3", indonesian: "Memasak", english: "cooked" },
  { chapter: 3, category: "Verb", type: "Ving", indonesian: "Memasak", english: "cooking" },
  
  { chapter: 3, category: "Verb", type: "V1", indonesian: "Menggoreng", english: "fry" },
  { chapter: 3, category: "Verb", type: "V2", indonesian: "Menggoreng", english: "fried" },
  { chapter: 3, category: "Verb", type: "V3", indonesian: "Menggoreng", english: "fried" },
  { chapter: 3, category: "Verb", type: "Ving", indonesian: "Menggoreng", english: "frying" },
  
  { chapter: 3, category: "Verb", type: "V1", indonesian: "Merebus", english: "boil" },
  { chapter: 3, category: "Verb", type: "V2", indonesian: "Merebus", english: "boiled" },
  { chapter: 3, category: "Verb", type: "V3", indonesian: "Merebus", english: "boiled" },
  { chapter: 3, category: "Verb", type: "Ving", indonesian: "Merebus", english: "boiling" },
  
  { chapter: 3, category: "Verb", type: "V1", indonesian: "Menuang", english: "pour" },
  { chapter: 3, category: "Verb", type: "V2", indonesian: "Menuang", english: "poured" },
  { chapter: 3, category: "Verb", type: "V3", indonesian: "Menuang", english: "poured" },
  { chapter: 3, category: "Verb", type: "Ving", indonesian: "Menuang", english: "pouring" },
  
  { chapter: 3, category: "Verb", type: "V1", indonesian: "Mengaduk", english: "stir" },
  { chapter: 3, category: "Verb", type: "V2", indonesian: "Mengaduk", english: "stirred" },
  { chapter: 3, category: "Verb", type: "V3", indonesian: "Mengaduk", english: "stirred" },
  { chapter: 3, category: "Verb", type: "Ving", indonesian: "Mengaduk", english: "stirring" },
  
  { chapter: 3, category: "Verb", type: "V1", indonesian: "Mencuci piring", english: "wash dishes" },
  { chapter: 3, category: "Verb", type: "V2", indonesian: "Mencuci piring", english: "washed dishes" },
  { chapter: 3, category: "Verb", type: "V3", indonesian: "Mencuci piring", english: "washed dishes" },
  { chapter: 3, category: "Verb", type: "Ving", indonesian: "Mencuci piring", english: "washing dishes" },
  
  { chapter: 3, category: "Verb", type: "V1", indonesian: "Menyiapkan", english: "prepare" },
  { chapter: 3, category: "Verb", type: "V2", indonesian: "Menyiapkan", english: "prepared" },
  { chapter: 3, category: "Verb", type: "V3", indonesian: "Menyiapkan", english: "prepared" },
  { chapter: 3, category: "Verb", type: "Ving", indonesian: "Menyiapkan", english: "preparing" },
  
  { chapter: 3, category: "Verb", type: "V1", indonesian: "Memanggang", english: "grill" },
  { chapter: 3, category: "Verb", type: "V2", indonesian: "Memanggang", english: "grilled" },
  { chapter: 3, category: "Verb", type: "V3", indonesian: "Memanggang", english: "grilled" },
  { chapter: 3, category: "Verb", type: "Ving", indonesian: "Memanggang", english: "grilling" },
  
  // Nouns
  { chapter: 3, category: "Noun", type: "Noun", indonesian: "Persiapan", english: "preparation" },
  { chapter: 3, category: "Noun", type: "Noun", indonesian: "Pilihan", english: "choice" },
  { chapter: 3, category: "Noun", type: "Noun", indonesian: "Rasa", english: "taste" },
  { chapter: 3, category: "Noun", type: "Noun", indonesian: "Tambahan", english: "addition" },
  { chapter: 3, category: "Noun", type: "Noun", indonesian: "Pekerjaan rumah", english: "chore" },
  
  // Adjectives
  { chapter: 3, category: "Adjective", type: "Adj", indonesian: "Enak", english: "nice" },
  { chapter: 3, category: "Adjective", type: "Adj", indonesian: "Istimewa", english: "special" },
  { chapter: 3, category: "Adjective", type: "Adj", indonesian: "Matang", english: "ripe" },
  { chapter: 3, category: "Adjective", type: "Adj", indonesian: "Hambar", english: "tasteless" },
  { chapter: 3, category: "Adjective", type: "Adj", indonesian: "Kecut", english: "sour" },
  
  // Adverbs
  { chapter: 3, category: "Adverb", type: "Adv", indonesian: "Setiap hari", english: "every day" },
  { chapter: 3, category: "Adverb", type: "Adv", indonesian: "Di sini", english: "here" },
  { chapter: 3, category: "Adverb", type: "Adv", indonesian: "Di sana", english: "there" },
  { chapter: 3, category: "Adverb", type: "Adv", indonesian: "Di dalam", english: "inside" },
  { chapter: 3, category: "Adverb", type: "Adv", indonesian: "Di luar", english: "outside" },

  // ================= CHAPTER 4 =================
  // Verbs
  { chapter: 4, category: "Verb", type: "V1", indonesian: "Membayar", english: "pay" },
  { chapter: 4, category: "Verb", type: "V2", indonesian: "Membayar", english: "paid" },
  { chapter: 4, category: "Verb", type: "V3", indonesian: "Membayar", english: "paid" },
  { chapter: 4, category: "Verb", type: "Ving", indonesian: "Membayar", english: "paying" },
  
  { chapter: 4, category: "Verb", type: "V1", indonesian: "Membeli", english: "buy" },
  { chapter: 4, category: "Verb", type: "V2", indonesian: "Membeli", english: "bought" },
  { chapter: 4, category: "Verb", type: "V3", indonesian: "Membeli", english: "bought" },
  { chapter: 4, category: "Verb", type: "Ving", indonesian: "Membeli", english: "buying" },
  
  { chapter: 4, category: "Verb", type: "V1", indonesian: "Menjual", english: "sell" },
  { chapter: 4, category: "Verb", type: "V2", indonesian: "Menjual", english: "sold" },
  { chapter: 4, category: "Verb", type: "V3", indonesian: "Menjual", english: "sold" },
  { chapter: 4, category: "Verb", type: "Ving", indonesian: "Menjual", english: "selling" },
  
  { chapter: 4, category: "Verb", type: "V1", indonesian: "Memesan", english: "reserve" },
  { chapter: 4, category: "Verb", type: "V2", indonesian: "Memesan", english: "reserved" },
  { chapter: 4, category: "Verb", type: "V3", indonesian: "Memesan", english: "reserved" },
  { chapter: 4, category: "Verb", type: "Ving", indonesian: "Memesan", english: "reserving" },
  
  { chapter: 4, category: "Verb", type: "V1", indonesian: "Menunggu", english: "wait for" },
  { chapter: 4, category: "Verb", type: "V2", indonesian: "Menunggu", english: "waited for" },
  { chapter: 4, category: "Verb", type: "V3", indonesian: "Menunggu", english: "waited for" },
  { chapter: 4, category: "Verb", type: "Ving", indonesian: "Menunggu", english: "waiting for" },
  
  { chapter: 4, category: "Verb", type: "V1", indonesian: "Mengantar", english: "deliver" },
  { chapter: 4, category: "Verb", type: "V2", indonesian: "Mengantar", english: "delivered" },
  { chapter: 4, category: "Verb", type: "V3", indonesian: "Mengantar", english: "delivered" },
  { chapter: 4, category: "Verb", type: "Ving", indonesian: "Mengantar", english: "delivering" },
  
  { chapter: 4, category: "Verb", type: "V1", indonesian: "Merekomendasikan", english: "recommend" },
  { chapter: 4, category: "Verb", type: "V2", indonesian: "Merekomendasikan", english: "recommended" },
  { chapter: 4, category: "Verb", type: "V3", indonesian: "Merekomendasikan", english: "recommended" },
  { chapter: 4, category: "Verb", type: "Ving", indonesian: "Merekomendasikan", english: "recommending" },
  
  { chapter: 4, category: "Verb", type: "V1", indonesian: "Menawarkan", english: "offer" },
  { chapter: 4, category: "Verb", type: "V2", indonesian: "Menawarkan", english: "offered" },
  { chapter: 4, category: "Verb", type: "V3", indonesian: "Menawarkan", english: "offered" },
  { chapter: 4, category: "Verb", type: "Ving", indonesian: "Menawarkan", english: "offering" },
  
  { chapter: 4, category: "Verb", type: "V1", indonesian: "Melayani", english: "serve" },
  { chapter: 4, category: "Verb", type: "V2", indonesian: "Melayani", english: "served" },
  { chapter: 4, category: "Verb", type: "V3", indonesian: "Melayani", english: "served" },
  { chapter: 4, category: "Verb", type: "Ving", indonesian: "Melayani", english: "serving" },
  
  { chapter: 4, category: "Verb", type: "V1", indonesian: "Membersihkan", english: "clean" },
  { chapter: 4, category: "Verb", type: "V2", indonesian: "Membersihkan", english: "cleaned" },
  { chapter: 4, category: "Verb", type: "V3", indonesian: "Membersihkan", english: "cleaned" },
  { chapter: 4, category: "Verb", type: "Ving", indonesian: "Membersihkan", english: "cleaning" },
  
  // Nouns
  { chapter: 4, category: "Noun", type: "Noun", indonesian: "Penawaran", english: "offer" },
  { chapter: 4, category: "Noun", type: "Noun", indonesian: "Perjalanan", english: "journey" },
  { chapter: 4, category: "Noun", type: "Noun", indonesian: "Izin", english: "permission" },
  { chapter: 4, category: "Noun", type: "Noun", indonesian: "Pengeluaran", english: "expense" },
  { chapter: 4, category: "Noun", type: "Noun", indonesian: "Perdagangan", english: "trade" },
  
  // Adjectives
  { chapter: 4, category: "Adjective", type: "Adj", indonesian: "Murah", english: "cheap" },
  { chapter: 4, category: "Adjective", type: "Adj", indonesian: "Mahal", english: "expensive" },
  { chapter: 4, category: "Adjective", type: "Adj", indonesian: "Lapar", english: "hungry" },
  { chapter: 4, category: "Adjective", type: "Adj", indonesian: "Lambat", english: "slow" },
  { chapter: 4, category: "Adjective", type: "Adj", indonesian: "Cepat", english: "fast" },
  
  // Adverbs
  { chapter: 4, category: "Adverb", type: "Adv", indonesian: "Segera", english: "soon" },
  { chapter: 4, category: "Adverb", type: "Adv", indonesian: "Nanti", english: "later" },
  { chapter: 4, category: "Adverb", type: "Adv", indonesian: "Dgn senang hati", english: "happily" },
  { chapter: 4, category: "Adverb", type: "Adv", indonesian: "Dgn lambat", english: "slowly" },
  { chapter: 4, category: "Adverb", type: "Adv", indonesian: "Dgn cepat", english: "fast" },

  // ================= CHAPTER 5 =================
  // Verbs
  { chapter: 5, category: "Verb", type: "V1", indonesian: "Mengerjakan", english: "do" },
  { chapter: 5, category: "Verb", type: "V2", indonesian: "Mengerjakan", english: "did" },
  { chapter: 5, category: "Verb", type: "V3", indonesian: "Mengerjakan", english: "done" },
  { chapter: 5, category: "Verb", type: "Ving", indonesian: "Mengerjakan", english: "doing" },
  
  { chapter: 5, category: "Verb", type: "V1", indonesian: "Menulis", english: "write" },
  { chapter: 5, category: "Verb", type: "V2", indonesian: "Menulis", english: "wrote" },
  { chapter: 5, category: "Verb", type: "V3", indonesian: "Menulis", english: "written" },
  { chapter: 5, category: "Verb", type: "Ving", indonesian: "Menulis", english: "writing" },
  
  { chapter: 5, category: "Verb", type: "V1", indonesian: "Mengajar", english: "teach" },
  { chapter: 5, category: "Verb", type: "V2", indonesian: "Mengajar", english: "taught" },
  { chapter: 5, category: "Verb", type: "V3", indonesian: "Mengajar", english: "taught" },
  { chapter: 5, category: "Verb", type: "Ving", indonesian: "Mengajar", english: "teaching" },
  
  { chapter: 5, category: "Verb", type: "V1", indonesian: "Membaca", english: "read" },
  { chapter: 5, category: "Verb", type: "V2", indonesian: "Membaca", english: "read" },
  { chapter: 5, category: "Verb", type: "V3", indonesian: "Membaca", english: "read" },
  { chapter: 5, category: "Verb", type: "Ving", indonesian: "Membaca", english: "reading" },
  
  { chapter: 5, category: "Verb", type: "V1", indonesian: "Berusaha", english: "try" },
  { chapter: 5, category: "Verb", type: "V2", indonesian: "Berusaha", english: "tried" },
  { chapter: 5, category: "Verb", type: "V3", indonesian: "Berusaha", english: "tried" },
  { chapter: 5, category: "Verb", type: "Ving", indonesian: "Berusaha", english: "trying" },
  
  { chapter: 5, category: "Verb", type: "V1", indonesian: "Belajar", english: "learn" },
  { chapter: 5, category: "Verb", type: "V2", indonesian: "Belajar", english: "learned" },
  { chapter: 5, category: "Verb", type: "V3", indonesian: "Belajar", english: "learned" },
  { chapter: 5, category: "Verb", type: "Ving", indonesian: "Belajar", english: "learning" },
  
  { chapter: 5, category: "Verb", type: "V1", indonesian: "Bertanya", english: "ask" },
  { chapter: 5, category: "Verb", type: "V2", indonesian: "Bertanya", english: "asked" },
  { chapter: 5, category: "Verb", type: "V3", indonesian: "Bertanya", english: "asked" },
  { chapter: 5, category: "Verb", type: "Ving", indonesian: "Bertanya", english: "asking" },
  
  { chapter: 5, category: "Verb", type: "V1", indonesian: "Menjawab", english: "answer" },
  { chapter: 5, category: "Verb", type: "V2", indonesian: "Menjawab", english: "answered" },
  { chapter: 5, category: "Verb", type: "V3", indonesian: "Menjawab", english: "answered" },
  { chapter: 5, category: "Verb", type: "Ving", indonesian: "Menjawab", english: "answering" },
  
  { chapter: 5, category: "Verb", type: "V1", indonesian: "Menjelaskan", english: "explain" },
  { chapter: 5, category: "Verb", type: "V2", indonesian: "Menjelaskan", english: "explained" },
  { chapter: 5, category: "Verb", type: "V3", indonesian: "Menjelaskan", english: "explained" },
  { chapter: 5, category: "Verb", type: "Ving", indonesian: "Menjelaskan", english: "explaining" },
  
  { chapter: 5, category: "Verb", type: "V1", indonesian: "Menyontek", english: "cheat" },
  { chapter: 5, category: "Verb", type: "V2", indonesian: "Menyontek", english: "cheated" },
  { chapter: 5, category: "Verb", type: "V3", indonesian: "Menyontek", english: "cheated" },
  { chapter: 5, category: "Verb", type: "Ving", indonesian: "Menyontek", english: "cheating" },
  
  // Nouns
  { chapter: 5, category: "Noun", type: "Noun", indonesian: "Cara", english: "way" },
  { chapter: 5, category: "Noun", type: "Noun", indonesian: "Tujuan", english: "purpose" },
  { chapter: 5, category: "Noun", type: "Noun", indonesian: "Pertanyaan", english: "question" },
  { chapter: 5, category: "Noun", type: "Noun", indonesian: "Pengulangan", english: "repetition" },
  { chapter: 5, category: "Noun", type: "Noun", indonesian: "Penjelasan", english: "explanation" },
  
  // Adjectives
  { chapter: 5, category: "Adjective", type: "Adj", indonesian: "Mudah", english: "easy" },
  { chapter: 5, category: "Adjective", type: "Adj", indonesian: "Sulit", english: "difficult" },
  { chapter: 5, category: "Adjective", type: "Adj", indonesian: "Percaya diri", english: "confident" },
  { chapter: 5, category: "Adjective", type: "Adj", indonesian: "Berani", english: "brave" },
  { chapter: 5, category: "Adjective", type: "Adj", indonesian: "Malu", english: "shy" },
  
  // Adverbs
  { chapter: 5, category: "Adverb", type: "Adv", indonesian: "Dgn mudah", english: "easily" },
  { chapter: 5, category: "Adverb", type: "Adv", indonesian: "Dgn percaya diri", english: "confidently" },
  { chapter: 5, category: "Adverb", type: "Adv", indonesian: "Dgn berani", english: "bravely" },
  { chapter: 5, category: "Adverb", type: "Adv", indonesian: "Dgn baik", english: "well" },
  { chapter: 5, category: "Adverb", type: "Adv", indonesian: "Dgn keras (1)", english: "hard" },

  // ================= CHAPTER 6 =================
  // Verbs
  { chapter: 6, category: "Verb", type: "V1", indonesian: "Melangar", english: "break" },
  { chapter: 6, category: "Verb", type: "V2", indonesian: "Melangar", english: "broke" },
  { chapter: 6, category: "Verb", type: "V3", indonesian: "Melangar", english: "broken" },
  { chapter: 6, category: "Verb", type: "Ving", indonesian: "Melangar", english: "breaking" },

  { chapter: 6, category: "Verb", type: "V1", indonesian: "Berdoa", english: "pray" },
  { chapter: 6, category: "Verb", type: "V2", indonesian: "Berdoa", english: "prayed" },
  { chapter: 6, category: "Verb", type: "V3", indonesian: "Berdoa", english: "prayed" },
  { chapter: 6, category: "Verb", type: "Ving", indonesian: "Berdoa", english: "praying" },

  { chapter: 6, category: "Verb", type: "V1", indonesian: "Memohon", english: "beg" },
  { chapter: 6, category: "Verb", type: "V2", indonesian: "Memohon", english: "begged" },
  { chapter: 6, category: "Verb", type: "V3", indonesian: "Memohon", english: "begged" },
  { chapter: 6, category: "Verb", type: "Ving", indonesian: "Memohon", english: "begging" },

  { chapter: 6, category: "Verb", type: "V1", indonesian: "Mengabulkan", english: "grant" },
  { chapter: 6, category: "Verb", type: "V2", indonesian: "Mengabulkan", english: "granted" },
  { chapter: 6, category: "Verb", type: "V3", indonesian: "Mengabulkan", english: "granted" },
  { chapter: 6, category: "Verb", type: "Ving", indonesian: "Mengabulkan", english: "granting" },

  { chapter: 6, category: "Verb", type: "V1", indonesian: "Memberkahi", english: "bless" },
  { chapter: 6, category: "Verb", type: "V2", indonesian: "Memberkahi", english: "blessed" },
  { chapter: 6, category: "Verb", type: "V3", indonesian: "Memberkahi", english: "blessed" },
  { chapter: 6, category: "Verb", type: "Ving", indonesian: "Memberkahi", english: "blessing" },

  { chapter: 6, category: "Verb", type: "V1", indonesian: "Membimbing", english: "guide" },
  { chapter: 6, category: "Verb", type: "V2", indonesian: "Membimbing", english: "guided" },
  { chapter: 6, category: "Verb", type: "V3", indonesian: "Membimbing", english: "guided" },
  { chapter: 6, category: "Verb", type: "Ving", indonesian: "Membimbing", english: "guiding" },

  { chapter: 6, category: "Verb", type: "V1", indonesian: "Mematuhi", english: "obey" },
  { chapter: 6, category: "Verb", type: "V2", indonesian: "Mematuhi", english: "obeyed" },
  { chapter: 6, category: "Verb", type: "V3", indonesian: "Mematuhi", english: "obeyed" },
  { chapter: 6, category: "Verb", type: "Ving", indonesian: "Mematuhi", english: "obeying" },

  { chapter: 6, category: "Verb", type: "V1", indonesian: "Berkhotbah", english: "preach" },
  { chapter: 6, category: "Verb", type: "V2", indonesian: "Berkhotbah", english: "preached" },
  { chapter: 6, category: "Verb", type: "V3", indonesian: "Berkhotbah", english: "preached" },
  { chapter: 6, category: "Verb", type: "Ving", indonesian: "Berkhotbah", english: "preaching" },

  { chapter: 6, category: "Verb", type: "V1", indonesian: "Mendengarkan", english: "listen to" },
  { chapter: 6, category: "Verb", type: "V2", indonesian: "Mendengarkan", english: "listened to" },
  { chapter: 6, category: "Verb", type: "V3", indonesian: "Mendengarkan", english: "listened to" },
  { chapter: 6, category: "Verb", type: "Ving", indonesian: "Mendengarkan", english: "listening to" },

  { chapter: 6, category: "Verb", type: "V1", indonesian: "Memuji", english: "praise" },
  { chapter: 6, category: "Verb", type: "V2", indonesian: "Memuji", english: "praised" },
  { chapter: 6, category: "Verb", type: "V3", indonesian: "Memuji", english: "praised" },
  { chapter: 6, category: "Verb", type: "Ving", indonesian: "Memuji", english: "praising" },

  // Nouns
  { chapter: 6, category: "Noun", type: "Noun", indonesian: "Harapan", english: "hope" },
  { chapter: 6, category: "Noun", type: "Noun", indonesian: "Masjid", english: "mosque" },
  { chapter: 6, category: "Noun", type: "Noun", indonesian: "Gereja", english: "church" },
  { chapter: 6, category: "Noun", type: "Noun", indonesian: "Keyakinan", english: "faith" },
  { chapter: 6, category: "Noun", type: "Noun", indonesian: "Bimbingan", english: "guidance" },

  // Adjectives
  { chapter: 6, category: "Adjective", type: "Adj", indonesian: "Keras (suara)", english: "loud" },
  { chapter: 6, category: "Adjective", type: "Adj", indonesian: "Diam", english: "silent" },
  { chapter: 6, category: "Adjective", type: "Adj", indonesian: "Bersyukur", english: "grateful" },
  { chapter: 6, category: "Adjective", type: "Adj", indonesian: "Singkat", english: "brief" },
  { chapter: 6, category: "Adjective", type: "Adj", indonesian: "Sepi", english: "quiet" },

  // Adverbs
  { chapter: 6, category: "Adverb", type: "Adv", indonesian: "Dgn keras (2)", english: "loudly" },
  { chapter: 6, category: "Adverb", type: "Adv", indonesian: "Tanpa suara", english: "silently" },
  { chapter: 6, category: "Adverb", type: "Adv", indonesian: "Secara singkat", english: "briefly" },
  { chapter: 6, category: "Adverb", type: "Adv", indonesian: "Akhirnya", english: "finally" },
  { chapter: 6, category: "Adverb", type: "Adv", indonesian: "Secara teratur", english: "regularly" },

  // ================= CHAPTER 7 =================
  // Verbs
  { chapter: 7, category: "Verb", type: "V1", indonesian: "Memotong", english: "cut" },
  { chapter: 7, category: "Verb", type: "V2", indonesian: "Memotong", english: "cut" },
  { chapter: 7, category: "Verb", type: "V3", indonesian: "Memotong", english: "cut" },
  { chapter: 7, category: "Verb", type: "Ving", indonesian: "Memotong", english: "cutting" },

  { chapter: 7, category: "Verb", type: "V1", indonesian: "Menggali", english: "dig" },
  { chapter: 7, category: "Verb", type: "V2", indonesian: "Menggali", english: "dug" },
  { chapter: 7, category: "Verb", type: "V3", indonesian: "Menggali", english: "dug" },
  { chapter: 7, category: "Verb", type: "Ving", indonesian: "Menggali", english: "digging" },

  { chapter: 7, category: "Verb", type: "V1", indonesian: "Menyapu", english: "sweep" },
  { chapter: 7, category: "Verb", type: "V2", indonesian: "Menyapu", english: "swept" },
  { chapter: 7, category: "Verb", type: "V3", indonesian: "Menyapu", english: "swept" },
  { chapter: 7, category: "Verb", type: "Ving", indonesian: "Menyapu", english: "sweeping" },

  { chapter: 7, category: "Verb", type: "V1", indonesian: "Mengurus", english: "take care of" },
  { chapter: 7, category: "Verb", type: "V2", indonesian: "Mengurus", english: "took care of" },
  { chapter: 7, category: "Verb", type: "V3", indonesian: "Mengurus", english: "taken care of" },
  { chapter: 7, category: "Verb", type: "Ving", indonesian: "Mengurus", english: "taking care of" },

  { chapter: 7, category: "Verb", type: "V1", indonesian: "Menebang", english: "cut down" },
  { chapter: 7, category: "Verb", type: "V2", indonesian: "Menebang", english: "cut down" },
  { chapter: 7, category: "Verb", type: "V3", indonesian: "Menebang", english: "cut down" },
  { chapter: 7, category: "Verb", type: "Ving", indonesian: "Menebang", english: "cutting down" },

  { chapter: 7, category: "Verb", type: "V1", indonesian: "Menanam", english: "plant" },
  { chapter: 7, category: "Verb", type: "V2", indonesian: "Menanam", english: "planted" },
  { chapter: 7, category: "Verb", type: "V3", indonesian: "Menanam", english: "planted" },
  { chapter: 7, category: "Verb", type: "Ving", indonesian: "Menanam", english: "planting" },

  { chapter: 7, category: "Verb", type: "V1", indonesian: "Menyiram", english: "water" },
  { chapter: 7, category: "Verb", type: "V2", indonesian: "Menyiram", english: "watered" },
  { chapter: 7, category: "Verb", type: "V3", indonesian: "Menyiram", english: "watered" },
  { chapter: 7, category: "Verb", type: "Ving", indonesian: "Menyiram", english: "watering" },

  { chapter: 7, category: "Verb", type: "V1", indonesian: "Memupuk", english: "fertilize" },
  { chapter: 7, category: "Verb", type: "V2", indonesian: "Memupuk", english: "fertilized" },
  { chapter: 7, category: "Verb", type: "V3", indonesian: "Memupuk", english: "fertilized" },
  { chapter: 7, category: "Verb", type: "Ving", indonesian: "Memupuk", english: "fertilizing" },

  { chapter: 7, category: "Verb", type: "V1", indonesian: "Mencabut", english: "pull out" },
  { chapter: 7, category: "Verb", type: "V2", indonesian: "Mencabut", english: "pulled out" },
  { chapter: 7, category: "Verb", type: "V3", indonesian: "Mencabut", english: "pulled out" },
  { chapter: 7, category: "Verb", type: "Ving", indonesian: "Mencabut", english: "pulling out" },

  { chapter: 7, category: "Verb", type: "V1", indonesian: "Menghias", english: "decorate" },
  { chapter: 7, category: "Verb", type: "V2", indonesian: "Menghias", english: "decorated" },
  { chapter: 7, category: "Verb", type: "V3", indonesian: "Menghias", english: "decorated" },
  { chapter: 7, category: "Verb", type: "Ving", indonesian: "Menghias", english: "decorating" },

  // Nouns
  { chapter: 7, category: "Noun", type: "Noun", indonesian: "Pupuk", english: "fertilizer" },
  { chapter: 7, category: "Noun", type: "Noun", indonesian: "Panen", english: "harvest" },
  { chapter: 7, category: "Noun", type: "Noun", indonesian: "Tumpukan", english: "pile" },
  { chapter: 7, category: "Noun", type: "Noun", indonesian: "Sampah", english: "rubbish" },
  { chapter: 7, category: "Noun", type: "Noun", indonesian: "Ide", english: "idea" },

  // Adjectives
  { chapter: 7, category: "Adjective", type: "Adj", indonesian: "Kreatif", english: "creative" },
  { chapter: 7, category: "Adjective", type: "Adj", indonesian: "Subur", english: "fertile" },
  { chapter: 7, category: "Adjective", type: "Adj", indonesian: "Tandus", english: "barren" },
  { chapter: 7, category: "Adjective", type: "Adj", indonesian: "Kering", english: "dry" },
  { chapter: 7, category: "Adjective", type: "Adj", indonesian: "Dalam", english: "deep" },

  // Adverbs
  { chapter: 7, category: "Adverb", type: "Adv", indonesian: "Dimanapun", english: "everywhere" },
  { chapter: 7, category: "Adverb", type: "Adv", indonesian: "Saat ini", english: "at the moment" },
  { chapter: 7, category: "Adverb", type: "Adv", indonesian: "Secara alami", english: "naturally" },
  { chapter: 7, category: "Adverb", type: "Adv", indonesian: "Sekarang ini", english: "nowadays" },
  { chapter: 7, category: "Adverb", type: "Adv", indonesian: "Mungkin", english: "maybe" },

  // ================= CHAPTER 8 =================
  // Verbs
  { chapter: 8, category: "Verb", type: "V1", indonesian: "Mengambil", english: "take" },
  { chapter: 8, category: "Verb", type: "V2", indonesian: "Mengambil", english: "took" },
  { chapter: 8, category: "Verb", type: "V3", indonesian: "Mengambil", english: "taken" },
  { chapter: 8, category: "Verb", type: "Ving", indonesian: "Mengambil", english: "taking" },

  { chapter: 8, category: "Verb", type: "V1", indonesian: "Menjaga", english: "keep" },
  { chapter: 8, category: "Verb", type: "V2", indonesian: "Menjaga", english: "kept" },
  { chapter: 8, category: "Verb", type: "V3", indonesian: "Menjaga", english: "kept" },
  { chapter: 8, category: "Verb", type: "Ving", indonesian: "Menjaga", english: "keeping" },

  { chapter: 8, category: "Verb", type: "V1", indonesian: "Meminjamkan", english: "lend" },
  { chapter: 8, category: "Verb", type: "V2", indonesian: "Meminjamkan", english: "lent" },
  { chapter: 8, category: "Verb", type: "V3", indonesian: "Meminjamkan", english: "lent" },
  { chapter: 8, category: "Verb", type: "Ving", indonesian: "Meminjamkan", english: "lending" },

  { chapter: 8, category: "Verb", type: "V1", indonesian: "Meminjam", english: "borrow" },
  { chapter: 8, category: "Verb", type: "V2", indonesian: "Meminjam", english: "borrowed" },
  { chapter: 8, category: "Verb", type: "V3", indonesian: "Meminjam", english: "borrowed" },
  { chapter: 8, category: "Verb", type: "Ving", indonesian: "Meminjam", english: "borrowing" },

  { chapter: 8, category: "Verb", type: "V1", indonesian: "Menabung", english: "save" },
  { chapter: 8, category: "Verb", type: "V2", indonesian: "Menabung", english: "saved" },
  { chapter: 8, category: "Verb", type: "V3", indonesian: "Menabung", english: "saved" },
  { chapter: 8, category: "Verb", type: "Ving", indonesian: "Menabung", english: "saving" },

  { chapter: 8, category: "Verb", type: "V1", indonesian: "Membantu", english: "help" },
  { chapter: 8, category: "Verb", type: "V2", indonesian: "Membantu", english: "helped" },
  { chapter: 8, category: "Verb", type: "V3", indonesian: "Membantu", english: "helped" },
  { chapter: 8, category: "Verb", type: "Ving", indonesian: "Membantu", english: "helping" },

  { chapter: 8, category: "Verb", type: "V1", indonesian: "Menginvestasikan", english: "invest" },
  { chapter: 8, category: "Verb", type: "V2", indonesian: "Menginvestasikan", english: "invested" },
  { chapter: 8, category: "Verb", type: "V3", indonesian: "Menginvestasikan", english: "invested" },
  { chapter: 8, category: "Verb", type: "Ving", indonesian: "Menginvestasikan", english: "investing" },

  { chapter: 8, category: "Verb", type: "V1", indonesian: "Menyusun", english: "arrange" },
  { chapter: 8, category: "Verb", type: "V2", indonesian: "Menyusun", english: "arranged" },
  { chapter: 8, category: "Verb", type: "V3", indonesian: "Menyusun", english: "arranged" },
  { chapter: 8, category: "Verb", type: "Ving", indonesian: "Menyusun", english: "arranging" },

  { chapter: 8, category: "Verb", type: "V1", indonesian: "Menghitung", english: "calculate" },
  { chapter: 8, category: "Verb", type: "V2", indonesian: "Menghitung", english: "calculated" },
  { chapter: 8, category: "Verb", type: "V3", indonesian: "Menghitung", english: "calculated" },
  { chapter: 8, category: "Verb", type: "Ving", indonesian: "Menghitung", english: "calculating" },

  { chapter: 8, category: "Verb", type: "V1", indonesian: "Mengantri", english: "queue up" },
  { chapter: 8, category: "Verb", type: "V2", indonesian: "Mengantri", english: "queued up" },
  { chapter: 8, category: "Verb", type: "V3", indonesian: "Mengantri", english: "queued up" },
  { chapter: 8, category: "Verb", type: "Ving", indonesian: "Mengantri", english: "queuing up" },

  // Nouns
  { chapter: 8, category: "Noun", type: "Noun", indonesian: "Anggaran", english: "budget" },
  { chapter: 8, category: "Noun", type: "Noun", indonesian: "Pinjaman", english: "loan" },
  { chapter: 8, category: "Noun", type: "Noun", indonesian: "Kesabaran", english: "patience" },
  { chapter: 8, category: "Noun", type: "Noun", indonesian: "Keselamatan", english: "safety" },
  { chapter: 8, category: "Noun", type: "Noun", indonesian: "Keuntungan", english: "advantage" },

  // Adjectives
  { chapter: 8, category: "Adjective", type: "Adj", indonesian: "Aman", english: "safe" },
  { chapter: 8, category: "Adjective", type: "Adj", indonesian: "Boros", english: "prodigal" },
  { chapter: 8, category: "Adjective", type: "Adj", indonesian: "Hemat", english: "economical" },
  { chapter: 8, category: "Adjective", type: "Adj", indonesian: "Bersalah", english: "guilty" },
  { chapter: 8, category: "Adjective", type: "Adj", indonesian: "Pelit", english: "stingy" },

  // Adverbs
  { chapter: 8, category: "Adverb", type: "Adv", indonesian: "Dgn aman", english: "safely" },
  { chapter: 8, category: "Adverb", type: "Adv", indonesian: "Sungguh", english: "really" },
  { chapter: 8, category: "Adverb", type: "Adv", indonesian: "Dgn benar", english: "correctly" },
  { chapter: 8, category: "Adverb", type: "Adv", indonesian: "Dgn indah", english: "beautifully" },
  { chapter: 8, category: "Adverb", type: "Adv", indonesian: "Hampir tdk pernah", english: "hardly ever" }
];
