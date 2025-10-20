'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {".git/COMMIT_EDITMSG": "a8297d555dd34879e8e48e1cf12acefa",
".git/config": "d3877eb5f9439481cda7cd980c5ca0b6",
".git/description": "a0a7c3fff21f2aea3cfa1d0316dd816c",
".git/HEAD": "cf7dd3ce51958c5f13fece957cc417fb",
".git/hooks/applypatch-msg.sample": "ce562e08d8098926a3862fc6e7905199",
".git/hooks/commit-msg.sample": "579a3c1e12a1e74a98169175fb913012",
".git/hooks/fsmonitor-watchman.sample": "a0b2633a2c8e97501610bd3f73da66fc",
".git/hooks/post-update.sample": "2b7ea5cee3c49ff53d41e00785eb974c",
".git/hooks/pre-applypatch.sample": "054f9ffb8bfe04a599751cc757226dda",
".git/hooks/pre-commit.sample": "5029bfab85b1c39281aa9697379ea444",
".git/hooks/pre-merge-commit.sample": "39cb268e2a85d436b9eb6f47614c3cbc",
".git/hooks/pre-push.sample": "2c642152299a94e05ea26eae11993b13",
".git/hooks/pre-rebase.sample": "56e45f2bcbc8226d2b4200f7c46371bf",
".git/hooks/pre-receive.sample": "2ad18ec82c20af7b5926ed9cea6aeedd",
".git/hooks/prepare-commit-msg.sample": "2b5c047bdb474555e1787db32b2d2fc5",
".git/hooks/push-to-checkout.sample": "c7ab00c7784efeadad3ae9b228d4b4db",
".git/hooks/sendemail-validate.sample": "4d67df3a8d5c98cb8565c07e42be0b04",
".git/hooks/update.sample": "647ae13c682f7827c22f5fc08a03674e",
".git/index": "104394ad0edf427275c6d82b6816a95d",
".git/info/exclude": "036208b4a1ab4a235d75c181e685e5a3",
".git/logs/HEAD": "c1a6033ecb20c2bdce1b847200e07944",
".git/logs/refs/heads/main": "1a8c262786577d434c0671b99f3b0023",
".git/logs/refs/remotes/origin/main": "83490c4ad3468d107f82dc8bddeb55a6",
".git/objects/02/1d4f3579879a4ac147edbbd8ac2d91e2bc7323": "9e9721befbee4797263ad5370cd904ff",
".git/objects/0d/1d848868fdb28e8d33dd980a80833722c0e705": "fe9ffc9b7a71231d8224ffca64373f8d",
".git/objects/0d/92727e4714826ac6100c74a00d42c2df9c56ff": "d8272c88556c12d37c14a1daab47b243",
".git/objects/0d/c6dd57a79a8eae82d773f04145c55d780dfe0e": "c02d63ec3f236fe5ad398fcb594f8121",
".git/objects/0e/183842c29a91d0115901ac6179e962fbdc7b42": "655f4fb25b9b374f9ddcc311354af858",
".git/objects/0e/cf694b983f99e0276aa7d90646e3834bbc8c86": "36686f1e3d4acad596ef3c0e093c8c14",
".git/objects/17/744a48681753ef0c3baa0be7a75df1cc1a8449": "eac02bbc29c105718519bf85cbcfef38",
".git/objects/1f/d76a1ae35bc8924ec246b0c6137c197e9bcbae": "d1e62a6b94e5c3fc0addb19840f26455",
".git/objects/20/3a3ff5cc524ede7e585dff54454bd63a1b0f36": "4b23a88a964550066839c18c1b5c461e",
".git/objects/24/b40a193c787a33292f8fcb910b7e9de011503f": "befd8d8bb4367ab91fa38b857ebebe7e",
".git/objects/28/53517b4800a284e653739216765c02d71fc3b6": "3a09dd186dccf69d3d3b04d03be01e41",
".git/objects/29/30b81361ed99978292d94748ae8cfef3089c6c": "008bcc798e197a39c5c9db49be6fd89b",
".git/objects/29/f22f56f0c9903bf90b2a78ef505b36d89a9725": "e85914d97d264694217ae7558d414e81",
".git/objects/2a/24ae6648d66ea5ced35ac048161ea09bb12a16": "7482b99cb403e1a15ea8bb07d6ee2156",
".git/objects/2c/2c91176e1b2686ee0c75c36d47f01109d68515": "5e28cd33547570c5cbe023660f64c091",
".git/objects/2c/9b55bfdd8d98e3dbbe781c21a49c897fb7e90f": "b071429996b254908db50800f5a29f0b",
".git/objects/32/782ed884ac17fe6dfa929676ede8b87a2e493a": "63081b582d3a41b63b0cb1db520f0c79",
".git/objects/3a/3254c7e3ece10c643d86f5e30a667d43b9712b": "b4136a483a1ebe42fcad73c4b8009cdc",
".git/objects/3a/ce84dea034c4cace0d8322ec09c1a59028bc80": "c3186da8f9d94114a97db7984163c7be",
".git/objects/3f/61230143d7d727beb0e564d13fed4c744cceec": "07be5298d3c9a4ac2c7881a829762437",
".git/objects/3f/a8af6cbe3795791780d6bd0e6c371617269fb2": "88cabab828139d83cc1575a9193e740e",
".git/objects/48/5ca53088a7ae75370016560429a1a1939d1d4f": "afb780e32d6569e04234a7233d7a238f",
".git/objects/49/32d94512aa7fe02b9efaf8ca9a5cac54eee73d": "7ae425b2e8ea8e4c3ba723513a71a23d",
".git/objects/4c/1982cbd907e1a7e7172d226f11aa7ed4c54843": "2383833725bc2d6069d9ccc6cb9520d3",
".git/objects/4d/bf9da7bcce5387354fe394985b98ebae39df43": "534c022f4a0845274cbd61ff6c9c9c33",
".git/objects/4f/fbe6ec4693664cb4ff395edf3d949bd4607391": "2beb9ca6c799e0ff64e0ad79f9e55e69",
".git/objects/56/90750c11c63a9d62559ff1caa554a24d2b7b68": "76481e3fc90cf2571ea4d220e8c4fff6",
".git/objects/58/61a8e4f09ebd3e8ad1da52539ba30012662c71": "528c3482595f3a34fb9e9f57926b9c96",
".git/objects/59/52b4106955f94441644e154ec584884a64274d": "65c542f984bb52abe9dcb14db08aa019",
".git/objects/60/128cd9feb42ac1e117e8eb826af400c0f42ffc": "65a05d8645f5e60b9611c63212e81411",
".git/objects/62/7728dbc00161c612abbf04c4d90baa2dea5166": "a151833fa349d3d182b62eecaa2027e1",
".git/objects/6a/08ff446198742a6f0bcf35dbaa7056236f8488": "bfa48117c418520d304f2b935d0343e4",
".git/objects/6b/9862a1351012dc0f337c9ee5067ed3dbfbb439": "85896cd5fba127825eb58df13dfac82b",
".git/objects/6d/140a7c3dfea5e3a5632f8bc3fb5a2d113308e7": "b7533059e2a7c8f2e4db6bead45837d2",
".git/objects/71/0fad74aeb3dc96a663814f4f59084ecbfb3102": "8b11448b16ade654c57e4d86a99c8872",
".git/objects/7a/6c1911dddaea52e2dbffc15e45e428ec9a9915": "f1dee6885dc6f71f357a8e825bda0286",
".git/objects/7b/f37d03de9df22210a2c42f2e6c394625654009": "b22c84acd3b7cd89c17d3b794814c992",
".git/objects/7d/0edcb55cb7e82cb5960c1b4bd5347752524904": "6228225e51222f66da7eb9d7e644c90d",
".git/objects/7e/0d3b62d0a068863449714bb89ddcffd1dd41c6": "f93602527ab146999c56026bf92dbd3a",
".git/objects/7f/96578969d25259c7eab93ea261a9f70a983423": "fb9cdf43ba77b0aa657458187948e44c",
".git/objects/88/cfd48dff1169879ba46840804b412fe02fefd6": "e42aaae6a4cbfbc9f6326f1fa9e3380c",
".git/objects/8a/aa46ac1ae21512746f852a42ba87e4165dfdd1": "1d8820d345e38b30de033aa4b5a23e7b",
".git/objects/8f/0b793a5d35db00f759cbe566e5eb91fb4cc414": "95d0e1a0b62f9c1dcaa16eab569436d6",
".git/objects/90/5d2d84074347c6392906df21e09306ec0b0235": "b10997fb57f08e8b5914fef201b9ea45",
".git/objects/91/6ebbb3c60572a933f554f52675581b366933de": "4df60ea5ce8cc90e01e79c371e7aac2c",
".git/objects/94/770f6c5e6b74b3c555a39e8a4b4fbcd5eb1bd1": "cb7d42af300ab07e13d243080b7a8cba",
".git/objects/96/a5091638951a007c4aa53d843e36577f0c0bc8": "7b462aa16c2afdb8b14f5ca2e0fe886f",
".git/objects/97/7edd646b90b01b6b997b7b29f9aba75dbf199c": "85f539a644c4e28e7d8cd4734d10c3e4",
".git/objects/98/0d49437042d93ffa850a60d02cef584a35a85c": "8e18e4c1b6c83800103ff097cc222444",
".git/objects/9b/3ef5f169177a64f91eafe11e52b58c60db3df2": "91d370e4f73d42e0a622f3e44af9e7b1",
".git/objects/9d/8f550202eff452c083b09b70880afd05edee64": "fde8f3e4e34c918c125f235d8c2447ec",
".git/objects/9e/22e19ff67f8a81edeb5aba13207645b0717ffb": "0455386dc04895edd8970f90ecf3d257",
".git/objects/9e/3b4630b3b8461ff43c272714e00bb47942263e": "accf36d08c0545fa02199021e5902d52",
".git/objects/a2/335bac8fe0ccbe6bb84b09504abc41967f642a": "e2ac21612f68710b3b37b2835de5a019",
".git/objects/a4/6c1a31eb7428b51b0b65d854adc2fe6e1c9bc1": "f99b5bb87c84b8aa101aca6c775ab367",
".git/objects/ab/9e7b2ad485a8ed1a6db63f95b20c7392abf7d8": "e68f6c6b37a908a8ef9c5f9ba2c3554b",
".git/objects/ab/cfe04dc0b6df636d3d3d1051f39f06773cc7a9": "900419abfaaff456380c30810e1d540a",
".git/objects/ae/a65e4bb061e62aad00363f4afeca8c53206575": "3a8b6bad55c14f39f7aeede7afd8f6e3",
".git/objects/b5/209924b90c0ce2faa587c2ee04821cc44f29ee": "0cb03b4794960d6c40eea9b7e5a83162",
".git/objects/b6/b8806f5f9d33389d53c2868e6ea1aca7445229": "b14016efdbcda10804235f3a45562bbf",
".git/objects/b7/49bfef07473333cf1dd31e9eed89862a5d52aa": "36b4020dca303986cad10924774fb5dc",
".git/objects/b8/f28c45176fd1a4c0a58e7e3bad8b4069fa3ea6": "26c0124c46eeab4ccfa055d5c97c9744",
".git/objects/b9/2a0d854da9a8f73216c4a0ef07a0f0a44e4373": "f62d1eb7f51165e2a6d2ef1921f976f3",
".git/objects/c3/824b030cc976dde704a5adb82107eb3ff3dc6f": "074c3a984192e9dd73e9b52f65420f8b",
".git/objects/c4/016f7d68c0d70816a0c784867168ffa8f419e1": "fdf8b8a8484741e7a3a558ed9d22f21d",
".git/objects/c6/ab29b0e234c0e318f0c7883698f764e65938b8": "0099d6ec75ec40f28d64c727332e034d",
".git/objects/c7/8af8c3cf8b0532636b9b74d68d4f8d68df441a": "596338847527736bc2b90ce85e364824",
".git/objects/ca/3bba02c77c467ef18cffe2d4c857e003ad6d5d": "316e3d817e75cf7b1fd9b0226c088a43",
".git/objects/d2/52d9263790a5d6243206e260826fb0f8b95f4b": "99520d09a3a643f16060aff4c6e77220",
".git/objects/d4/3532a2348cc9c26053ddb5802f0e5d4b8abc05": "3dad9b209346b1723bb2cc68e7e42a44",
".git/objects/d6/9c56691fbdb0b7efa65097c7cc1edac12a6d3e": "868ce37a3a78b0606713733248a2f579",
".git/objects/da/c0fec691b4e4ef873a829926bb44fce7f8ef90": "2e156f7491b552f1f92dc5c853eccdf8",
".git/objects/e3/e9ee754c75ae07cc3d19f9b8c1e656cc4946a1": "14066365125dcce5aec8eb1454f0d127",
".git/objects/e5/36954ecc503c9cdab65c5bfeb678351dd5d43b": "18824240fe5651a9153fc2cd4bca460e",
".git/objects/e5/38c60a5e3bffe03e0a2594b26e449f628ee8af": "1dc2f62e4948231bca3be0a8999cdb15",
".git/objects/e5/81c8b6b7327bbf816106c3418d7e99f7bb0826": "cd9a46278ecb5bd4d074252256d50432",
".git/objects/e5/fee68a200a5b531c4bc9c800c2a062106dad25": "5147d958fea196282b246dd868e32baa",
".git/objects/e9/94225c71c957162e2dcc06abe8295e482f93a2": "2eed33506ed70a5848a0b06f5b754f2c",
".git/objects/eb/9b4d76e525556d5d89141648c724331630325d": "37c0954235cbe27c4d93e74fe9a578ef",
".git/objects/ed/b55d4deb8363b6afa65df71d1f9fd8c7787f22": "886ebb77561ff26a755e09883903891d",
".git/objects/ed/d990a6b4a972cc2a0a4df30efc171244d37fe2": "404db3c3f07afc16a33b1b586b253d95",
".git/objects/f2/04823a42f2d890f945f70d88b8e2d921c6ae26": "6b47f314ffc35cf6a1ced3208ecc857d",
".git/objects/f2/62f7af4b2b791cd04bc1ef7223d15278a003ce": "56f210936496fb57177f714298c4af2b",
".git/objects/f2/af392fd5137f368bee615714f30592db99033b": "953cf38116d9fa8d0ee1de08bf841208",
".git/objects/f5/72b90ef57ee79b82dd846c6871359a7cb10404": "e68f5265f0bb82d792ff536dcb99d803",
".git/objects/f6/f1ca84252b164c2efb134298c747ff434569dc": "a9a2a249b0306607d94f77da9feb406d",
".git/objects/fb/d4a89b64596090d72e4a4707ec19a4cc8f2fcf": "38c4b17267879e31f1a5012853f44e5c",
".git/objects/fc/ee511d4694159f469681c679a5bebc2b2244ae": "1bf35ca2a6459d2567a5facc7c838657",
".git/objects/fd/2af45557a21fc686e93ac0b7bc23abc8a7bba2": "a4c8cc6522ccc3d48b8b4d37871343c0",
".git/objects/fe/3b987e61ed346808d9aa023ce3073530ad7426": "dc7db10bf25046b27091222383ede515",
".git/refs/heads/main": "174897445ed549e7ef8f65201f85e72b",
".git/refs/remotes/origin/main": "174897445ed549e7ef8f65201f85e72b",
"1favicon.png": "5dcef449791fa27946b3d35ad8803796",
"assets/AssetManifest.bin": "2d5cd97d744c4d150a2daac98fa171e4",
"assets/AssetManifest.bin.json": "e1ba00bb986c46e4d21d30670bf05da5",
"assets/AssetManifest.json": "6d00ad01730548702d63cd5510f86f8e",
"assets/assets/images/bg_kue.png": "4b65748f354b9c4575cc7f8a2f598f55",
"assets/assets/images/bg_lucu.png": "d78458092e2b02a7d96b50fb8df77a54",
"assets/assets/images/bg_menu.png": "d78458092e2b02a7d96b50fb8df77a54",
"assets/assets/images/bg_minuman.png": "d78458092e2b02a7d96b50fb8df77a54",
"assets/assets/images/bg_register.png": "597b0892359544b0d6d81b241cc001c4",
"assets/assets/images/bg_roti.png": "c3217595c9012b6f3cad500bf312ea15",
"assets/assets/images/boba.png": "31662f56d3b0f1a6a298125c4c531ced",
"assets/assets/images/brownies.png": "1569ce8b27d60e660b41d17a81417d64",
"assets/assets/images/cappuccino.png": "af24a7eda1c5df22c28067691b52e2a1",
"assets/assets/images/cheesecake.png": "11cc8e605452c85851f0541778b1676b",
"assets/assets/images/croissant.png": "efae27b20693f7de7570811dbbf9eb69",
"assets/assets/images/cupcake.png": "af1103037642d7beee9bc7b1886c2afd",
"assets/assets/images/es_kopi.png": "01aa900d0101669e6c2ccc51063f2905",
"assets/assets/images/latte.png": "56070145b8ddd950b23a6760247116a7",
"assets/assets/images/macaron.png": "6e5ac0a6ba3f749ed86efdc187422f37",
"assets/assets/images/matcha.png": "f1a2ee22cda3a2a22c72b336fec0e243",
"assets/assets/images/milkshake.png": "221453f096383423eab1cf89940d2945",
"assets/assets/images/mojito.png": "c59bc025845d12f1d4884fbb3591ea78",
"assets/assets/images/mousse.png": "22892d1f2e7d55afa188856c76bf8be1",
"assets/assets/images/pudding.png": "974459fd821191e7f2c1aecaed2bb4e4",
"assets/assets/images/red_velvet.png": "312ceefb865df0806ff4402666ade89c",
"assets/assets/images/roti_cokelat.png": "c0fa26d7072d940f62f7b86fb8767e52",
"assets/assets/images/roti_keju.png": "16352e3d5231cd8123b712986b8dd0b1",
"assets/assets/images/roti_kopi.png": "97d5ecc6d490ea287a808f22e9dad182",
"assets/assets/images/smoothie.png": "e37f165aacce89ca5e404089d037fc5a",
"assets/assets/images/tiramisu.png": "6d2d5ee6539307ac837e16df57c61a74",
"assets/assets/logo.png": "1f38c69f9fb2b58e3aa4acf64517d120",
"assets/FontManifest.json": "c75f7af11fb9919e042ad2ee704db319",
"assets/fonts/MaterialIcons-Regular.otf": "19c386ca04000e5bca06c179c42a1f8f",
"assets/NOTICES": "35dd0abf009f6db884db0fe8ed37c914",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/packages/font_awesome_flutter/lib/fonts/Font-Awesome-7-Brands-Regular-400.otf": "555c1f44baff546ce9c6dc0be8cdee72",
"assets/packages/font_awesome_flutter/lib/fonts/Font-Awesome-7-Free-Regular-400.otf": "43ef70816034a943040c0a8f3343846a",
"assets/packages/font_awesome_flutter/lib/fonts/Font-Awesome-7-Free-Solid-900.otf": "3ad6441ef458360ef02de4ff831379c7",
"assets/packages/getwidget/icons/dribble.png": "1e36936e4411f32b0e28fd8335495647",
"assets/packages/getwidget/icons/facebook.png": "293dc099a89c74ae34a028b1ecd2c1f0",
"assets/packages/getwidget/icons/google.png": "596c5544c21e9d6cb02b0768f60f589a",
"assets/packages/getwidget/icons/line.png": "da8d1b531d8189396d68dfcd8cb37a79",
"assets/packages/getwidget/icons/linkedin.png": "822742104a63a720313f6a14d3134f61",
"assets/packages/getwidget/icons/pinterest.png": "d52ccb1e2a8277e4c37b27b234c9f931",
"assets/packages/getwidget/icons/slack.png": "19155b848beeb39c1ffcf743608e2fde",
"assets/packages/getwidget/icons/twitter.png": "caee56343a870ebd76a090642d838139",
"assets/packages/getwidget/icons/wechat.png": "ba10e8b2421bde565e50dfabc202feb7",
"assets/packages/getwidget/icons/whatsapp.png": "30632e569686a4b84cc68169fb9ce2e1",
"assets/packages/getwidget/icons/youtube.png": "1bfda73ab724ad40eb8601f1e7dbc1b9",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "140ccb7d34d0a55065fbd422b843add6",
"canvaskit/canvaskit.js.symbols": "58832fbed59e00d2190aa295c4d70360",
"canvaskit/canvaskit.wasm": "07b9f5853202304d3b0749d9306573cc",
"canvaskit/chromium/canvaskit.js": "5e27aae346eee469027c80af0751d53d",
"canvaskit/chromium/canvaskit.js.symbols": "193deaca1a1424049326d4a91ad1d88d",
"canvaskit/chromium/canvaskit.wasm": "24c77e750a7fa6d474198905249ff506",
"canvaskit/skwasm.js": "1ef3ea3a0fec4569e5d531da25f34095",
"canvaskit/skwasm.js.symbols": "0088242d10d7e7d6d2649d1fe1bda7c1",
"canvaskit/skwasm.wasm": "264db41426307cfc7fa44b95a7772109",
"canvaskit/skwasm_heavy.js": "413f5b2b2d9345f37de148e2544f584f",
"canvaskit/skwasm_heavy.js.symbols": "3c01ec03b5de6d62c34e17014d1decd3",
"canvaskit/skwasm_heavy.wasm": "8034ad26ba2485dab2fd49bdd786837b",
"favicon.png": "1f38c69f9fb2b58e3aa4acf64517d120",
"flutter.js": "888483df48293866f9f41d3d9274a779",
"flutter_bootstrap.js": "e1ec79a67246701b463aba93dd985a35",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "2d8162b467b7bc28cba14fa22c78c68b",
"/": "2d8162b467b7bc28cba14fa22c78c68b",
"main.dart.js": "95e4625d2d39c57146d8b77b9b66cfc9",
"manifest.json": "f5c719283775455ac542ac5a0939e7ba",
"version.json": "4b94e8428c7f30844bdec7fad23ae647"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
