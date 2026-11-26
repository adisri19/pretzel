export type Puppy = {
  slug: string;
  name: string;
  displayName: string;
  breed: string;
  gender: 'male' | 'female' | 'both';
  genderLabel: string;
  age: string;
  hasVideo: boolean;
  videos: string[];
  available: boolean;
  origin: 'local' | 'imported';
  where: string;
  doorColor: string;
  imgPosition: { x: string; y: string };
  imgBgColor: string;
  image: string;
  alt: string;
  gallery: string[];
  description?: string;
};

export const puppies: Puppy[] = [
  {
    "slug": "maltipoo-max-male",
    "name": "Max",
    "displayName": "Max",
    "breed": "Maltipoo",
    "gender": "male",
    "genderLabel": "boy",
    "age": "3 months",
    "hasVideo": true,
    "videos": [
      "/media/jNYYlZcF2IuE/61af7a5e09/b942a5_a1fa75c7bf2f4d688ec0ce0344baef67.mp4"
    ],
    "available": true,
    "origin": "imported",
    "where": "Imported for you",
    "doorColor": "#a24a1a",
    "imgPosition": {
      "x": "53.8%",
      "y": "44.3%"
    },
    "imgBgColor": "#785838",
    "image": "/media/Z0ToauDx7Eve/5fffe4d022/b942a5_4b8cfb8204d24eadaf524332aba1dc15-mv2.webp",
    "alt": "Max, male Maltipoo puppy",
    "gallery": [
      "/media/Z0ToauDx7Eve/5fffe4d022/b942a5_4b8cfb8204d24eadaf524332aba1dc15-mv2.webp"
    ],
    "description": "Meet Max: Maltipoo, boy, 3 months. Verified vet check, vaccinations, and health certificate included."
  },
  {
    "slug": "korean-teacup-maltipoo-female",
    "name": "Korean Teacup Maltipoo",
    "displayName": "Korean Teacup Maltipoo",
    "breed": "Korean Teacup Maltipoo",
    "gender": "female",
    "genderLabel": "girl",
    "age": "2 months",
    "hasVideo": true,
    "videos": [
      "/media/sfXWPM3b8qVt/5b2a08dab3/b942a5_fc2a6555d51b4e65b8ad229592c3755b.mp4"
    ],
    "available": true,
    "origin": "imported",
    "where": "Imported for you",
    "doorColor": "#5a3a28",
    "imgPosition": {
      "x": "52.5%",
      "y": "42.6%"
    },
    "imgBgColor": "#e8e8e8",
    "image": "/media/gAaGwoGej2g6/5523e884dd/b942a5_50f0ae67c9ff437d911597d52a9e63b3-mv2.jpg",
    "alt": "Female Korean Teacup Maltipoo puppy",
    "gallery": [
      "/media/gAaGwoGej2g6/5523e884dd/b942a5_50f0ae67c9ff437d911597d52a9e63b3-mv2.jpg",
      "/media/lrYgKCzauGW9/862b350f1f/b942a5_dd7daf7c699444a8bfea0bb4dcf963a1-mv2.jpg",
      "/media/2HME5hUXxDGx/c14e39aab8/b942a5_bab687bfd14446ed854f19e1550eb266-mv2.jpg",
      "/media/_I7jTQ-C-Dh5/b09aa1a0f5/b942a5_830ab138aef84b82b3db7b48185ee50c-mv2.jpg",
      "/media/kutyfJpoJ-DA/ca1aa390f9/b942a5_71048e5af78a49e4b6e412bee89631e2-mv2.jpg",
      "/media/NCtufeu82GJy/0cb53c797a/b942a5_ebec2dc631bf4872aeb94a01c0f12dd7-mv2.jpg",
      "/media/fQuTnvGZbJAa/86ed3161c6/b942a5_5d0c26e331114666b05aeb4fca8cd3f1-mv2.jpg",
      "/media/ds4-88xZCxr-/8317b998ec/b942a5_b9aafc7b5d0040e4819b526de9f4c1e2-mv2.jpg",
      "/media/vdAI8reODuzV/51cc01057b/b942a5_27cb35500f7b4c53b3e379324de49ba7-mv2.jpg",
      "/media/3brH1qwkxHa9/5f4c527879/b942a5_4b29b9e240d145ce8673732fa58dc7ec-mv2.jpg"
    ],
    "description": "Meet Korean Teacup Maltipoo: Korean Teacup Maltipoo, girl, 2 months. Verified vet check, vaccinations, and health certificate included."
  },
  {
    "slug": "korean-teacup-poodle-female",
    "name": "Korean Teacup Poodle",
    "displayName": "Korean Teacup Poodle",
    "breed": "Korean Teacup Poodle",
    "gender": "female",
    "genderLabel": "girl",
    "age": "2 months",
    "hasVideo": false,
    "videos": [],
    "available": true,
    "origin": "imported",
    "where": "Imported for you",
    "doorColor": "#d4893f",
    "imgPosition": {
      "x": "54.5%",
      "y": "45.7%"
    },
    "imgBgColor": "#f8d8b8",
    "image": "/media/xeMJCapr5vcU/e618c653b2/b942a5_14376a216177484dbbb27995d0f6aeb7-mv2.jpg",
    "alt": "Female Korean Teacup Poodle puppy",
    "gallery": [
      "/media/xeMJCapr5vcU/e618c653b2/b942a5_14376a216177484dbbb27995d0f6aeb7-mv2.jpg",
      "/media/GcThnLZ1o_XO/f28ac11602/b942a5_e172674fef9e426eaff0e73a7e4eba77-mv2.jpg",
      "/media/-GPU8k3WeJq7/59ae864abe/b942a5_677a4998fefe4388b8c5f79d74129b88-mv2.jpg",
      "/media/9v0TRGsxL1vp/43b2f58f58/b942a5_e17e745414544ea1b578880ea1bf535b-mv2.jpg"
    ],
    "description": "Meet Korean Teacup Poodle: Korean Teacup Poodle, girl, 2 months. Verified vet check, vaccinations, and health certificate included."
  },
  {
    "slug": "maltipoo-cavapoo-male",
    "name": "Maltipoo & Cavapoo",
    "displayName": "Maltipoo & Cavapoo",
    "breed": "Maltipoo & Cavapoo",
    "gender": "male",
    "genderLabel": "boy",
    "age": "3 months Maltipoo & 2 months Cavapoo",
    "hasVideo": true,
    "videos": [
      "/media/_cJaO-ryO6ev/af9e004679/b942a5_93358f1b7c434434b226b19e9ee0705b.mp4"
    ],
    "available": true,
    "origin": "imported",
    "where": "Imported for you",
    "doorColor": "#b8644a",
    "imgPosition": {
      "x": "44.7%",
      "y": "29.5%"
    },
    "imgBgColor": "#b8a8a8",
    "image": "/media/YQhey4j7uWvZ/3ea10db6c1/b942a5_7ce7e7bd18424b6c8fb16dd30113ade2-mv2.jpg",
    "alt": "Male Maltipoo & Cavapoo puppy",
    "gallery": [
      "/media/YQhey4j7uWvZ/3ea10db6c1/b942a5_7ce7e7bd18424b6c8fb16dd30113ade2-mv2.jpg",
      "/media/jeaf0UcmFDSq/17b98c71ac/b942a5_244840afa15e4b008149736d5b894256-mv2.jpg"
    ],
    "description": "Maltipoo (Left) & Cavapoo (Right)."
  },
  {
    "slug": "toy-poodle-male-female",
    "name": "Toy Poodle",
    "displayName": "Toy Poodle",
    "breed": "Toy Poodle",
    "gender": "both",
    "genderLabel": "boy & girl",
    "age": "2 months",
    "hasVideo": false,
    "videos": [],
    "available": true,
    "origin": "imported",
    "where": "Imported for you",
    "doorColor": "#7a4a2e",
    "imgPosition": {
      "x": "65.4%",
      "y": "44.7%"
    },
    "imgBgColor": "#c8c8c8",
    "image": "/media/vMu0BPvkAZ-j/c65e53967d/b942a5_0b2c0c0d178c4005acbe28725a5ea573-mv2.jpg",
    "alt": "Toy Poodle puppy",
    "gallery": [
      "/media/vMu0BPvkAZ-j/c65e53967d/b942a5_0b2c0c0d178c4005acbe28725a5ea573-mv2.jpg",
      "/media/wi6_RA1P4tyP/770eee919a/b942a5_2a0eeb7824e648a7812a4ba0ab504986-mv2.jpg",
      "/media/Yip9Os6wu5UL/9031f811cb/b942a5_ae972de107eb4d9d9cfa33cb26845beb-mv2.jpg"
    ],
    "description": "Meet Toy Poodle: Toy Poodle, boy & girl, 2 months. Verified vet check, vaccinations, and health certificate included."
  },
  {
    "slug": "maltipoo-female-2",
    "name": "Maltipoo",
    "displayName": "Maltipoo",
    "breed": "Maltipoo",
    "gender": "female",
    "genderLabel": "girl",
    "age": "3 months",
    "hasVideo": true,
    "videos": [
      "/media/Q6DRbgSnEgtV/f069a77a72/b942a5_867cc819aad8444bbdc7ef58bccc22e3.mp4",
      "/media/F0GAEsYGQHAH/d28cb39828/b942a5_409c00762732451a9c914fd605f6427b.mp4",
      "/media/RC96jX2CHK7g/a33aea35af/b942a5_4363a677510a4d298769f98ad3d42742.mp4"
    ],
    "available": true,
    "origin": "imported",
    "where": "Imported for you",
    "doorColor": "#a24a1a",
    "imgPosition": {
      "x": "64.6%",
      "y": "42.3%"
    },
    "imgBgColor": "#080808",
    "image": "/media/3WJNmn6VVgVu/732f779474/b942a5_2b5dcece361b4589890ae920c66a1b70-mv2.jpg",
    "alt": "Female Maltipoo puppy",
    "gallery": [
      "/media/3WJNmn6VVgVu/732f779474/b942a5_2b5dcece361b4589890ae920c66a1b70-mv2.jpg",
      "/media/s4vjs4fDhIH5/13bc63e2d9/b942a5_814fc9ca21e943149ca1b73af08c0d50-mv2.jpg",
      "/media/P339nL9SBx1E/68f8b9aa08/b942a5_f4f6b9eaf3fa434d84e9011b104a2f2e-mv2.jpg",
      "/media/Bba5vIUEEoRl/b9cb795228/b942a5_2cea5a50b30b4e6d81ef2b71a4455d04-mv2.jpg"
    ],
    "description": "Meet Maltipoo: Maltipoo, girl, 3 months. Verified vet check, vaccinations, and health certificate included."
  },
  {
    "slug": "pomeranian-female",
    "name": "Pomeranian",
    "displayName": "Pomeranian",
    "breed": "Pomeranian",
    "gender": "female",
    "genderLabel": "girl",
    "age": "3 months",
    "hasVideo": false,
    "videos": [],
    "available": true,
    "origin": "imported",
    "where": "Imported for you",
    "doorColor": "#5a3a28",
    "imgPosition": {
      "x": "40.3%",
      "y": "44.3%"
    },
    "imgBgColor": "#080808",
    "image": "/media/3yOfnmoyPooH/81e0c7e00c/b942a5_556841b9a73942e5a9d782a683f3bc68-mv2.jpg",
    "alt": "Female Pomeranian puppy",
    "gallery": [
      "/media/3yOfnmoyPooH/81e0c7e00c/b942a5_556841b9a73942e5a9d782a683f3bc68-mv2.jpg",
      "/media/-kKg81ORXQbR/2df3e9d7fe/b942a5_04ffe4a8ebf2404fad62b654f5ffdf44-mv2.jpg",
      "/media/tWfepr0dPXso/6b8445f11e/b942a5_87c1bf878b9642b0abde73d40a4a672d-mv2.jpg"
    ],
    "description": "Meet Pomeranian: Pomeranian, girl, 3 months. Verified vet check, vaccinations, and health certificate included."
  },
  {
    "slug": "copper-male",
    "name": "Copper",
    "displayName": "Copper",
    "breed": "Cavapoo",
    "gender": "male",
    "genderLabel": "boy",
    "age": "2 months",
    "hasVideo": false,
    "videos": [],
    "available": true,
    "origin": "imported",
    "where": "Imported for you",
    "doorColor": "#d4893f",
    "imgPosition": {
      "x": "43.0%",
      "y": "50.5%"
    },
    "imgBgColor": "#e8d8c8",
    "image": "/media/O-6w4FYqE10j/be76f399cc/b942a5_bb73ebbb952047988f944f3a8e3052bd-mv2.jpg",
    "alt": "Copper, male Cavapoo puppy",
    "gallery": [
      "/media/O-6w4FYqE10j/be76f399cc/b942a5_bb73ebbb952047988f944f3a8e3052bd-mv2.jpg",
      "/media/57IVFGZFRSJ1/70ec15d562/b942a5_2c13cdda0a174e33b22cf65063e1aa7f-mv2.jpg",
      "/media/2stMgxztsgXb/8b643b4842/b942a5_ce135cde6ebe45abb75435a7ce7d6910-mv2.jpg",
      "/media/objS5G36nXH0/4d398662f6/b942a5_f29547489be747e597ed20c191e1f24c-mv2.jpg"
    ],
    "description": "Meet Copper: Cavapoo, boy, 2 months. Verified vet check, vaccinations, and health certificate included."
  },
  {
    "slug": "shitzu-female",
    "name": "Shih Tzu",
    "displayName": "Shih Tzu",
    "breed": "Shih Tzu",
    "gender": "female",
    "genderLabel": "girl",
    "age": "2 months",
    "hasVideo": false,
    "videos": [],
    "available": true,
    "origin": "imported",
    "where": "Imported for you",
    "doorColor": "#b8644a",
    "imgPosition": {
      "x": "44.8%",
      "y": "42.5%"
    },
    "imgBgColor": "#383848",
    "image": "/media/qNrTCSrsYyzY/168fa8c4ff/b942a5_eb14616c76c24da89afe7fa3b7d7ae6a-mv2.jpeg",
    "alt": "Female Shih Tzu puppy",
    "gallery": [
      "/media/qNrTCSrsYyzY/168fa8c4ff/b942a5_eb14616c76c24da89afe7fa3b7d7ae6a-mv2.jpeg",
      "/media/IiEprGOhv7PA/bc83339b6d/b942a5_c5497befad4d4a70937e669e6c67bbb2-mv2.jpeg"
    ],
    "description": "Meet Shih Tzu: Shih Tzu, girl, 2 months. Verified vet check, vaccinations, and health certificate included."
  },
  {
    "slug": "shitzu-male",
    "name": "Shih Tzu",
    "displayName": "Shih Tzu",
    "breed": "Shih Tzu",
    "gender": "male",
    "genderLabel": "boy",
    "age": "2 months",
    "hasVideo": false,
    "videos": [],
    "available": true,
    "origin": "imported",
    "where": "Imported for you",
    "doorColor": "#7a4a2e",
    "imgPosition": {
      "x": "40.3%",
      "y": "43.6%"
    },
    "imgBgColor": "#787888",
    "image": "/media/crgs9ih6as_M/e37bafb1bf/b942a5_344e49c6c34940d2b09a3ddd5c2e3234-mv2.jpg",
    "alt": "Male Shih Tzu puppy",
    "gallery": [
      "/media/crgs9ih6as_M/e37bafb1bf/b942a5_344e49c6c34940d2b09a3ddd5c2e3234-mv2.jpg",
      "/media/nGRgg9NQ0H_U/cb555fde1b/b942a5_38d832caea1148af824ab378c45ea865-mv2.jpg"
    ],
    "description": "Meet Shih Tzu: Shih Tzu, boy, 2 months. Verified vet check, vaccinations, and health certificate included."
  },
  {
    "slug": "maltipoo-female-1",
    "name": "Maltipoo",
    "displayName": "Maltipoo",
    "breed": "Maltipoo",
    "gender": "female",
    "genderLabel": "girl",
    "age": "2.5 months",
    "hasVideo": false,
    "videos": [],
    "available": true,
    "origin": "imported",
    "where": "Imported for you",
    "doorColor": "#a24a1a",
    "imgPosition": {
      "x": "47.5%",
      "y": "50.5%"
    },
    "imgBgColor": "#e8d8c8",
    "image": "/media/wNm2_VIBEQvK/4b68f59e75/b942a5_7dd33c9b78c04f78a6a1c7386fb55620-mv2.jpg",
    "alt": "Female Maltipoo puppy",
    "gallery": [
      "/media/wNm2_VIBEQvK/4b68f59e75/b942a5_7dd33c9b78c04f78a6a1c7386fb55620-mv2.jpg",
      "/media/Zsg0P8hWNXeY/888a9659ac/b942a5_1e2a534b212641c183efa8df90969da0-mv2.jpg",
      "/media/hvIVlpipXnjZ/7c954810e6/b942a5_9537342069974565827ab8ade1a52636-mv2.jpg",
      "/media/YhnrBy6ZwWks/1d241d42bc/b942a5_36c70cdc162d4d308ce2293077961c07-mv2.jpg"
    ],
    "description": "Meet Maltipoo: Maltipoo, girl, 2.5 months. Verified vet check, vaccinations, and health certificate included."
  },
  {
    "slug": "maltipoo-female",
    "name": "Maltipoo",
    "displayName": "Maltipoo",
    "breed": "Maltipoo",
    "gender": "female",
    "genderLabel": "girl",
    "age": "2 months",
    "hasVideo": false,
    "videos": [],
    "available": true,
    "origin": "imported",
    "where": "Imported for you",
    "doorColor": "#5a3a28",
    "imgPosition": {
      "x": "56.9%",
      "y": "49.2%"
    },
    "imgBgColor": "#e8d8c8",
    "image": "/media/lMhASnmIIVQ4/ad2353ad31/b942a5_6a5617708d75408b8f73725080ed0149-mv2.jpg",
    "alt": "Female Maltipoo puppy",
    "gallery": [
      "/media/lMhASnmIIVQ4/ad2353ad31/b942a5_6a5617708d75408b8f73725080ed0149-mv2.jpg",
      "/media/_NpYIcbNGQC0/0dfcc90259/b942a5_34efe8b4c5c244fca7bb059e5b08891e-mv2.jpg",
      "/media/l--XKCkJac6g/9e60957bb7/b942a5_6b2183f855cc4881933923f255131b51-mv2.jpg",
      "/media/N1XdMhMnfw-A/6ba6cbb4d2/b942a5_d7eb4c4b58174a26976134a7db05da78-mv2.jpg"
    ],
    "description": "Meet Maltipoo: Maltipoo, girl, 2 months. Verified vet check, vaccinations, and health certificate included."
  },
  {
    "slug": "korean-teacup-pomeranian-1",
    "name": "Korean Teacup Pomeranian",
    "displayName": "Korean Teacup Pomeranian",
    "breed": "Korean Teacup Pomeranian",
    "gender": "female",
    "genderLabel": "girl",
    "age": "2 months",
    "hasVideo": false,
    "videos": [],
    "available": true,
    "origin": "imported",
    "where": "Imported for you",
    "doorColor": "#d4893f",
    "imgPosition": {
      "x": "49.9%",
      "y": "51.3%"
    },
    "imgBgColor": "#d8d8d8",
    "image": "/media/EsAq2LSRvVCJ/4d553ed044/b942a5_a8d264c1aa754d80bc7c98917dfd1fda-mv2.jpg",
    "alt": "Female Korean Teacup Pomeranian puppy",
    "gallery": [
      "/media/EsAq2LSRvVCJ/4d553ed044/b942a5_a8d264c1aa754d80bc7c98917dfd1fda-mv2.jpg",
      "/media/NCYZMBazXOyI/a67f6a1316/b942a5_4439600d2b084918be65f14abbd5a67b-mv2.jpg"
    ],
    "description": "Meet Korean Teacup Pomeranian: Korean Teacup Pomeranian, girl, 2 months. Verified vet check, vaccinations, and health certificate included."
  },
  {
    "slug": "korean-teacup-pomeranian",
    "name": "Korean Teacup Pomeranian",
    "displayName": "Korean Teacup Pomeranian",
    "breed": "Korean Teacup Pomeranian",
    "gender": "female",
    "genderLabel": "girl",
    "age": "2 months",
    "hasVideo": false,
    "videos": [],
    "available": true,
    "origin": "imported",
    "where": "Imported for you",
    "doorColor": "#b8644a",
    "imgPosition": {
      "x": "49.9%",
      "y": "48.6%"
    },
    "imgBgColor": "#484848",
    "image": "/media/vzf7P8SPCZ-Q/a8db4ee114/b942a5_967bb346583b4146acb56607f5da5f21-mv2.jpg",
    "alt": "Female Korean Teacup Pomeranian puppy",
    "gallery": [
      "/media/vzf7P8SPCZ-Q/a8db4ee114/b942a5_967bb346583b4146acb56607f5da5f21-mv2.jpg",
      "/media/us2RC0-t56MV/755ebb01c3/b942a5_ea69dc41b8bc4f46b52ce710bdbfd947-mv2.jpg"
    ],
    "description": "Meet Korean Teacup Pomeranian: Korean Teacup Pomeranian, girl, 2 months. Verified vet check, vaccinations, and health certificate included."
  },
  {
    "slug": "korean-teacup-pomeranian-male",
    "name": "Korean Teacup Pomeranian",
    "displayName": "Korean Teacup Pomeranian",
    "breed": "Korean Teacup Pomeranian",
    "gender": "male",
    "genderLabel": "boy",
    "age": "2 months",
    "hasVideo": false,
    "videos": [],
    "available": true,
    "origin": "imported",
    "where": "Imported for you",
    "doorColor": "#7a4a2e",
    "imgPosition": {
      "x": "48.9%",
      "y": "44.1%"
    },
    "imgBgColor": "#080808",
    "image": "/media/nZTGFv46hrZI/fb9eeefc9c/b942a5_dcb8eb174915463ea0c40c58b7b0e406-mv2.jpg",
    "alt": "Male Korean Teacup Pomeranian puppy",
    "gallery": [
      "/media/nZTGFv46hrZI/fb9eeefc9c/b942a5_dcb8eb174915463ea0c40c58b7b0e406-mv2.jpg",
      "/media/vxOcjPUQjM2M/768e4b20eb/b942a5_86735dc871b942c8b823521cf5fcf31e-mv2.jpg",
      "/media/U_Qh2K9avqUE/3e9d7625dc/b942a5_f47099133ac14a69b1b1151c8f977a9a-mv2.jpg",
      "/media/b29CnSlKSaNP/f3fd8ae60a/b942a5_287558eefc7e4386ad0c30344e6c4c62-mv2.jpg"
    ],
    "description": "Meet Korean Teacup Pomeranian: Korean Teacup Pomeranian, boy, 2 months. Verified vet check, vaccinations, and health certificate included."
  }
];

export const goneHomePuppies: Puppy[] = [
  {
    "slug": "pomeranian-ace-boy",
    "name": "Ace",
    "displayName": "Ace",
    "breed": "Pomeranian",
    "gender": "male",
    "genderLabel": "boy",
    "age": "3 months",
    "hasVideo": false,
    "videos": [],
    "available": false,
    "origin": "imported",
    "where": "TeddyPups",
    "doorColor": "#a24a1a",
    "imgPosition": {
      "x": "52.8%",
      "y": "46.2%"
    },
    "imgBgColor": "#f8e8e8",
    "image": "/media/mihUKGFCatU3/0461cca56e/27b888_bac41adfadc44dce846a1c3fd0cdb0de-mv2.avif",
    "alt": "Ace, male Pomeranian puppy",
    "gallery": [
      "/media/mihUKGFCatU3/0461cca56e/27b888_bac41adfadc44dce846a1c3fd0cdb0de-mv2.avif"
    ],
    "description": "Ace has already found a loving forever family through TeddyPups U.A.E."
  },
  {
    "slug": "poodle-leo-male",
    "name": "Leo",
    "displayName": "Leo",
    "breed": "Poodle",
    "gender": "male",
    "genderLabel": "boy",
    "age": "3 months",
    "hasVideo": false,
    "videos": [],
    "available": false,
    "origin": "imported",
    "where": "TeddyPups",
    "doorColor": "#5a3a28",
    "imgPosition": {
      "x": "52.1%",
      "y": "38.0%"
    },
    "imgBgColor": "#f8e8e8",
    "image": "/media/QgFG5s09n-ss/81af626d2d/27b888_5f9a7189bb21477d832047aae2040921-mv2.avif",
    "alt": "Leo, male Poodle puppy",
    "gallery": [
      "/media/QgFG5s09n-ss/81af626d2d/27b888_5f9a7189bb21477d832047aae2040921-mv2.avif"
    ],
    "description": "Leo has already found a loving forever family through TeddyPups U.A.E."
  },
  {
    "slug": "maltipoo-mia-girl",
    "name": "Mia",
    "displayName": "Mia",
    "breed": "Maltipoo",
    "gender": "female",
    "genderLabel": "girl",
    "age": "3 months",
    "hasVideo": false,
    "videos": [],
    "available": false,
    "origin": "imported",
    "where": "TeddyPups",
    "doorColor": "#d4893f",
    "imgPosition": {
      "x": "50.3%",
      "y": "43.2%"
    },
    "imgBgColor": "#b88878",
    "image": "/media/4vu6_PGfL64H/537c367d85/27b888_747a4667fec640c69aad9bc045d61ac6-mv2.avif",
    "alt": "Sadie, female Maltipoo puppy, photo 4",
    "gallery": [
      "/media/4vu6_PGfL64H/537c367d85/27b888_747a4667fec640c69aad9bc045d61ac6-mv2.avif"
    ],
    "description": "Mia has already found a loving forever family through TeddyPups U.A.E."
  },
  {
    "slug": "maltipoo-sadie-girl",
    "name": "Sadie",
    "displayName": "Sadie",
    "breed": "Maltipoo",
    "gender": "female",
    "genderLabel": "girl",
    "age": "3 months",
    "hasVideo": false,
    "videos": [],
    "available": false,
    "origin": "imported",
    "where": "TeddyPups",
    "doorColor": "#b8644a",
    "imgPosition": {
      "x": "47.9%",
      "y": "41.8%"
    },
    "imgBgColor": "#f8d8d8",
    "image": "/media/159oT4F46uhk/b66c2be87f/27b888_ea6e7e0fcd43447d854657b6de98d4cb-mv2.avif",
    "alt": "Sadie, female Maltipoo puppy",
    "gallery": [
      "/media/159oT4F46uhk/b66c2be87f/27b888_ea6e7e0fcd43447d854657b6de98d4cb-mv2.avif"
    ],
    "description": "Sadie has already found a loving forever family through TeddyPups U.A.E."
  },
  {
    "slug": "blue-marle-pomeranian",
    "name": "Pomeranian",
    "displayName": "Pomeranian",
    "breed": "Boy",
    "gender": "female",
    "genderLabel": "girl",
    "age": "3 months",
    "hasVideo": false,
    "videos": [],
    "available": false,
    "origin": "imported",
    "where": "TeddyPups",
    "doorColor": "#7a4a2e",
    "imgPosition": {
      "x": "52.3%",
      "y": "51.6%"
    },
    "imgBgColor": "#887878",
    "image": "/media/bMSEHnYcBTFF/970fdc1ee6/27b888_5e612a215bf343328c08d99e0e9c5a37-mv2.avif",
    "alt": "Male Pomeranian puppy",
    "gallery": [
      "/media/bMSEHnYcBTFF/970fdc1ee6/27b888_5e612a215bf343328c08d99e0e9c5a37-mv2.avif"
    ],
    "description": "Pomeranian has already found a loving forever family through TeddyPups U.A.E."
  },
  {
    "slug": "pomsky-ollie-boy",
    "name": "Ollie",
    "displayName": "Ollie",
    "breed": "Pomsky",
    "gender": "male",
    "genderLabel": "boy",
    "age": "3 months",
    "hasVideo": false,
    "videos": [],
    "available": false,
    "origin": "imported",
    "where": "TeddyPups",
    "doorColor": "#a24a1a",
    "imgPosition": {
      "x": "53.2%",
      "y": "38.1%"
    },
    "imgBgColor": "#b8c888",
    "image": "/media/Qs2IHRk7OQIm/c16bea255c/27b888_ef3324a358d64858b4873a146574c3b9-mv2.avif",
    "alt": "Ollie, male Pomsky puppy",
    "gallery": [
      "/media/Qs2IHRk7OQIm/c16bea255c/27b888_ef3324a358d64858b4873a146574c3b9-mv2.avif"
    ],
    "description": "Ollie has already found a loving forever family through TeddyPups U.A.E."
  },
  {
    "slug": "maltipoo-bruno-boy",
    "name": "Bruno",
    "displayName": "Bruno",
    "breed": "Maltipoo",
    "gender": "male",
    "genderLabel": "boy",
    "age": "3 months",
    "hasVideo": false,
    "videos": [],
    "available": false,
    "origin": "imported",
    "where": "TeddyPups",
    "doorColor": "#5a3a28",
    "imgPosition": {
      "x": "46.4%",
      "y": "38.8%"
    },
    "imgBgColor": "#f8f8f8",
    "image": "/media/w-F8mJLs2gtj/f06147a6d3/27b888_301f58cbae624a1da36a79d46571043a-mv2.avif",
    "alt": "Bruno, male Maltipoo puppy",
    "gallery": [
      "/media/w-F8mJLs2gtj/f06147a6d3/27b888_301f58cbae624a1da36a79d46571043a-mv2.avif"
    ],
    "description": "Bruno has already found a loving forever family through TeddyPups U.A.E."
  },
  {
    "slug": "maltese-buddy-male",
    "name": "Buddy",
    "displayName": "Buddy",
    "breed": "Maltese",
    "gender": "male",
    "genderLabel": "boy",
    "age": "3 months",
    "hasVideo": false,
    "videos": [],
    "available": false,
    "origin": "imported",
    "where": "TeddyPups",
    "doorColor": "#d4893f",
    "imgPosition": {
      "x": "48.3%",
      "y": "37.6%"
    },
    "imgBgColor": "#d8d8d8",
    "image": "/media/5ygCaO2TQb3v/f23ade89fa/27b888_6053b478acb641d1865de22aef938977-mv2.avif",
    "alt": "Buddy, male Maltese puppy",
    "gallery": [
      "/media/5ygCaO2TQb3v/f23ade89fa/27b888_6053b478acb641d1865de22aef938977-mv2.avif"
    ],
    "description": "Buddy has already found a loving forever family through TeddyPups U.A.E."
  },
  {
    "slug": "maltese-charlie-male",
    "name": "Charlie",
    "displayName": "Charlie",
    "breed": "Maltese",
    "gender": "male",
    "genderLabel": "boy",
    "age": "3 months",
    "hasVideo": false,
    "videos": [],
    "available": false,
    "origin": "imported",
    "where": "TeddyPups",
    "doorColor": "#b8644a",
    "imgPosition": {
      "x": "46.8%",
      "y": "33.4%"
    },
    "imgBgColor": "#e8e8e8",
    "image": "/media/0c1rFiKXQLLk/75c6a20e15/27b888_b22287e7c1594de7ab2fba46eabea376-mv2.avif",
    "alt": "Charlie, male Maltese puppy",
    "gallery": [
      "/media/0c1rFiKXQLLk/75c6a20e15/27b888_b22287e7c1594de7ab2fba46eabea376-mv2.avif"
    ],
    "description": "Charlie has already found a loving forever family through TeddyPups U.A.E."
  },
  {
    "slug": "pomeranian-daisy-girl",
    "name": "Daisy",
    "displayName": "Daisy",
    "breed": "Pomeranian",
    "gender": "female",
    "genderLabel": "girl",
    "age": "3 months",
    "hasVideo": false,
    "videos": [],
    "available": false,
    "origin": "imported",
    "where": "TeddyPups",
    "doorColor": "#7a4a2e",
    "imgPosition": {
      "x": "47.8%",
      "y": "38.4%"
    },
    "imgBgColor": "#e8e8e8",
    "image": "/media/d_ji2d9LVy0R/b19b4cf1c2/27b888_c6cbb607448f469a96d73f3bc42a992d-mv2.avif",
    "alt": "Daisy, female Pomeranian puppy",
    "gallery": [
      "/media/d_ji2d9LVy0R/b19b4cf1c2/27b888_c6cbb607448f469a96d73f3bc42a992d-mv2.avif"
    ],
    "description": "Daisy has already found a loving forever family through TeddyPups U.A.E."
  },
  {
    "slug": "pomeranian-bella-female",
    "name": "Bella",
    "displayName": "Bella",
    "breed": "Pomeranian",
    "gender": "female",
    "genderLabel": "girl",
    "age": "3 months",
    "hasVideo": false,
    "videos": [],
    "available": false,
    "origin": "imported",
    "where": "TeddyPups",
    "doorColor": "#a24a1a",
    "imgPosition": {
      "x": "49.4%",
      "y": "36.9%"
    },
    "imgBgColor": "#181828",
    "image": "/media/9jwfs8kSZW7K/9b8ae31d11/27b888_ab014eabe44c4f6ebaacb9ef1869823f-mv2.avif",
    "alt": "Bella, female Pomeranian puppy",
    "gallery": [
      "/media/9jwfs8kSZW7K/9b8ae31d11/27b888_ab014eabe44c4f6ebaacb9ef1869823f-mv2.avif"
    ],
    "description": "Bella has already found a loving forever family through TeddyPups U.A.E."
  },
  {
    "slug": "poodle-teddy-male",
    "name": "Teddy",
    "displayName": "Teddy",
    "breed": "Poodle",
    "gender": "male",
    "genderLabel": "boy",
    "age": "3 months",
    "hasVideo": false,
    "videos": [],
    "available": false,
    "origin": "imported",
    "where": "TeddyPups",
    "doorColor": "#5a3a28",
    "imgPosition": {
      "x": "39.8%",
      "y": "37.5%"
    },
    "imgBgColor": "#e8e8e8",
    "image": "/media/9XFYXsuvjIcz/8d1efc8baa/27b888_430ebbf87dc84b93bcd0b61709a2eaa7-mv2.avif",
    "alt": "Teddy, male Poodle puppy",
    "gallery": [
      "/media/9XFYXsuvjIcz/8d1efc8baa/27b888_430ebbf87dc84b93bcd0b61709a2eaa7-mv2.avif"
    ],
    "description": "Teddy has already found a loving forever family through TeddyPups U.A.E."
  },
  {
    "slug": "poodle-molly-female",
    "name": "Molly",
    "displayName": "Molly",
    "breed": "Poodle",
    "gender": "female",
    "genderLabel": "girl",
    "age": "3 months",
    "hasVideo": false,
    "videos": [],
    "available": false,
    "origin": "imported",
    "where": "TeddyPups",
    "doorColor": "#d4893f",
    "imgPosition": {
      "x": "53.3%",
      "y": "37.7%"
    },
    "imgBgColor": "#c8a898",
    "image": "/media/WZKcpiogRBW7/9ebcb8d165/27b888_2b9e32b056624a45b62f7d7b4ec7d105-mv2.avif",
    "alt": "Molly, female Poodle puppy",
    "gallery": [
      "/media/WZKcpiogRBW7/9ebcb8d165/27b888_2b9e32b056624a45b62f7d7b4ec7d105-mv2.avif"
    ],
    "description": "Molly has already found a loving forever family through TeddyPups U.A.E."
  },
  {
    "slug": "pomski-coco-girl",
    "name": "Coco",
    "displayName": "Coco",
    "breed": "Pomsky",
    "gender": "female",
    "genderLabel": "girl",
    "age": "3 months",
    "hasVideo": false,
    "videos": [],
    "available": false,
    "origin": "imported",
    "where": "TeddyPups",
    "doorColor": "#b8644a",
    "imgPosition": {
      "x": "60.3%",
      "y": "38.5%"
    },
    "imgBgColor": "#f8f8f8",
    "image": "/media/CXIzj6hYrmuI/eff60812df/27b888_ce94335cf4714a99a78c799f666f9323-mv2.avif",
    "alt": "Coco, female Pomsky puppy",
    "gallery": [
      "/media/CXIzj6hYrmuI/eff60812df/27b888_ce94335cf4714a99a78c799f666f9323-mv2.avif"
    ],
    "description": "Coco has already found a loving forever family through TeddyPups U.A.E."
  },
  {
    "slug": "pomsky-rosie-girl",
    "name": "Rosie",
    "displayName": "Rosie",
    "breed": "Pomsky",
    "gender": "female",
    "genderLabel": "girl",
    "age": "3 months",
    "hasVideo": false,
    "videos": [],
    "available": false,
    "origin": "imported",
    "where": "TeddyPups",
    "doorColor": "#7a4a2e",
    "imgPosition": {
      "x": "49.1%",
      "y": "37.8%"
    },
    "imgBgColor": "#e8d8b8",
    "image": "/media/FhrW7pE84bji/f7c57baf49/27b888_08271c7de284451fb9c848757f4838fb-mv2.avif",
    "alt": "Rosie, female Pomsky puppy",
    "gallery": [
      "/media/FhrW7pE84bji/f7c57baf49/27b888_08271c7de284451fb9c848757f4838fb-mv2.avif"
    ],
    "description": "Rosie has already found a loving forever family through TeddyPups U.A.E."
  },
  {
    "slug": "pomeranian-leo-boy",
    "name": "Leo",
    "displayName": "Leo",
    "breed": "Pomeranian",
    "gender": "male",
    "genderLabel": "boy",
    "age": "3 months",
    "hasVideo": false,
    "videos": [],
    "available": false,
    "origin": "imported",
    "where": "TeddyPups",
    "doorColor": "#a24a1a",
    "imgPosition": {
      "x": "57.4%",
      "y": "32.4%"
    },
    "imgBgColor": "#e8e8e8",
    "image": "/media/5iCniMJshKud/8bfe42003c/27b888_84815fae2bd34283a7c79985cfc8b568-mv2.avif",
    "alt": "Leo, male Pomeranian puppy",
    "gallery": [
      "/media/5iCniMJshKud/8bfe42003c/27b888_84815fae2bd34283a7c79985cfc8b568-mv2.avif"
    ],
    "description": "Leo has already found a loving forever family through TeddyPups U.A.E."
  },
  {
    "slug": "poodle-molly-girl",
    "name": "Molly",
    "displayName": "Molly",
    "breed": "Poodle",
    "gender": "female",
    "genderLabel": "girl",
    "age": "3 months",
    "hasVideo": false,
    "videos": [],
    "available": false,
    "origin": "imported",
    "where": "TeddyPups",
    "doorColor": "#5a3a28",
    "imgPosition": {
      "x": "59.1%",
      "y": "37.7%"
    },
    "imgBgColor": "#784828",
    "image": "/media/lsaKvJhLwHB4/4cf2a02ed1/27b888_5aa959cec570411a8bb9372abe23f5e9-mv2.avif",
    "alt": "Molly, female Poodle puppy",
    "gallery": [
      "/media/lsaKvJhLwHB4/4cf2a02ed1/27b888_5aa959cec570411a8bb9372abe23f5e9-mv2.avif"
    ],
    "description": "Molly has already found a loving forever family through TeddyPups U.A.E."
  },
  {
    "slug": "poodle-rocky-boy",
    "name": "Rocky",
    "displayName": "Rocky",
    "breed": "Poodle",
    "gender": "male",
    "genderLabel": "boy",
    "age": "3 months",
    "hasVideo": false,
    "videos": [],
    "available": false,
    "origin": "imported",
    "where": "TeddyPups",
    "doorColor": "#d4893f",
    "imgPosition": {
      "x": "49.3%",
      "y": "38.0%"
    },
    "imgBgColor": "#f8e8f8",
    "image": "/media/51aMfxO7oeVe/6b70c96b1e/27b888_77a51d530b694ba58bc207f2a23e8620-mv2.avif",
    "alt": "Rocky, male Poodle puppy",
    "gallery": [
      "/media/51aMfxO7oeVe/6b70c96b1e/27b888_77a51d530b694ba58bc207f2a23e8620-mv2.avif"
    ],
    "description": "Rocky has already found a loving forever family through TeddyPups U.A.E."
  },
  {
    "slug": "maltipoo-sophie-girl",
    "name": "Sophie",
    "displayName": "Sophie",
    "breed": "Maltipoo",
    "gender": "female",
    "genderLabel": "girl",
    "age": "3 months",
    "hasVideo": false,
    "videos": [],
    "available": false,
    "origin": "imported",
    "where": "TeddyPups",
    "doorColor": "#b8644a",
    "imgPosition": {
      "x": "47.6%",
      "y": "37.8%"
    },
    "imgBgColor": "#d8b898",
    "image": "/media/PYYTxpqgo76_/ae53ae6d3c/27b888_0d89c05fa55c43d4b6d55d573be83e73-mv2.avif",
    "alt": "Sophie, female Maltipoo puppy",
    "gallery": [
      "/media/PYYTxpqgo76_/ae53ae6d3c/27b888_0d89c05fa55c43d4b6d55d573be83e73-mv2.avif"
    ],
    "description": "Sophie has already found a loving forever family through TeddyPups U.A.E."
  },
  {
    "slug": "maltipoo-lola-girl",
    "name": "Lola",
    "displayName": "Lola",
    "breed": "Maltipoo",
    "gender": "female",
    "genderLabel": "girl",
    "age": "3 months",
    "hasVideo": false,
    "videos": [],
    "available": false,
    "origin": "imported",
    "where": "TeddyPups",
    "doorColor": "#7a4a2e",
    "imgPosition": {
      "x": "54.3%",
      "y": "37.3%"
    },
    "imgBgColor": "#f8e8e8",
    "image": "/media/HPs4cYizPzy9/22b104e2c5/27b888_f24865b2456b46feb6ea6694fe90660f-mv2.avif",
    "alt": "Lola, female Maltipoo puppy",
    "gallery": [
      "/media/HPs4cYizPzy9/22b104e2c5/27b888_f24865b2456b46feb6ea6694fe90660f-mv2.avif"
    ],
    "description": "Lola has already found a loving forever family through TeddyPups U.A.E."
  },
  {
    "slug": "pomeranian-rex-boy",
    "name": "Rex",
    "displayName": "Rex",
    "breed": "Pomeranian",
    "gender": "male",
    "genderLabel": "boy",
    "age": "3 months",
    "hasVideo": false,
    "videos": [],
    "available": false,
    "origin": "imported",
    "where": "TeddyPups",
    "doorColor": "#a24a1a",
    "imgPosition": {
      "x": "49.7%",
      "y": "36.9%"
    },
    "imgBgColor": "#c8b8b8",
    "image": "/media/QIIvMqQTe9jr/d997ae172e/27b888_14fd6ec24bd94522bd54a5ae345240b8-mv2.avif",
    "alt": "Rex, male Pomeranian puppy",
    "gallery": [
      "/media/QIIvMqQTe9jr/d997ae172e/27b888_14fd6ec24bd94522bd54a5ae345240b8-mv2.avif"
    ],
    "description": "Rex has already found a loving forever family through TeddyPups U.A.E."
  },
  {
    "slug": "pomsky-finn-male",
    "name": "Finn",
    "displayName": "Finn",
    "breed": "Pomsky",
    "gender": "male",
    "genderLabel": "boy",
    "age": "3 months",
    "hasVideo": false,
    "videos": [],
    "available": false,
    "origin": "imported",
    "where": "TeddyPups",
    "doorColor": "#5a3a28",
    "imgPosition": {
      "x": "56.8%",
      "y": "50.1%"
    },
    "imgBgColor": "#b8b8b8",
    "image": "/media/tEAwWspMD8iG/1f55440daf/27b888_c68794a6e9ee442abb522a1d88a1e8cd-mv2.avif",
    "alt": "Finn, male Pomsky puppy",
    "gallery": [
      "/media/tEAwWspMD8iG/1f55440daf/27b888_c68794a6e9ee442abb522a1d88a1e8cd-mv2.avif"
    ],
    "description": "Finn has already found a loving forever family through TeddyPups U.A.E."
  },
  {
    "slug": "maltipoo-zoe-girl",
    "name": "Zoe",
    "displayName": "Zoe",
    "breed": "Maltipoo",
    "gender": "female",
    "genderLabel": "girl",
    "age": "3 months",
    "hasVideo": false,
    "videos": [],
    "available": false,
    "origin": "imported",
    "where": "TeddyPups",
    "doorColor": "#d4893f",
    "imgPosition": {
      "x": "32.8%",
      "y": "37.6%"
    },
    "imgBgColor": "#f8e8c8",
    "image": "/media/fxj_9aZOSxQM/90c10b9c91/27b888_89e442e0035442308fc87fe3d2837f1d-mv2.avif",
    "alt": "Zoe, female Maltipoo puppy",
    "gallery": [
      "/media/fxj_9aZOSxQM/90c10b9c91/27b888_89e442e0035442308fc87fe3d2837f1d-mv2.avif"
    ],
    "description": "Zoe has already found a loving forever family through TeddyPups U.A.E."
  },
  {
    "slug": "pomeranian-mimi-girl",
    "name": "Mimi",
    "displayName": "Mimi",
    "breed": "Pomeranian",
    "gender": "female",
    "genderLabel": "girl",
    "age": "3 months",
    "hasVideo": false,
    "videos": [],
    "available": false,
    "origin": "imported",
    "where": "TeddyPups",
    "doorColor": "#b8644a",
    "imgPosition": {
      "x": "58.1%",
      "y": "41.0%"
    },
    "imgBgColor": "#f8e8e8",
    "image": "/media/BLOZLPixUcjE/ea8ee97fd9/27b888_870c748ca6ee45cf8e0a311232dfe289-mv2.avif",
    "alt": "Mimi, female Pomeranian puppy",
    "gallery": [
      "/media/BLOZLPixUcjE/ea8ee97fd9/27b888_870c748ca6ee45cf8e0a311232dfe289-mv2.avif"
    ],
    "description": "Mimi has already found a loving forever family through TeddyPups U.A.E."
  },
  {
    "slug": "bichon-bailey-boy",
    "name": "Bailey",
    "displayName": "Bailey",
    "breed": "Bichon",
    "gender": "male",
    "genderLabel": "boy",
    "age": "3 months",
    "hasVideo": false,
    "videos": [],
    "available": false,
    "origin": "imported",
    "where": "TeddyPups",
    "doorColor": "#7a4a2e",
    "imgPosition": {
      "x": "51.6%",
      "y": "42.8%"
    },
    "imgBgColor": "#c8c8c8",
    "image": "/media/fI-hlHuSwrRw/e5ae9b6384/27b888_8d87239e23854214a8718ef8f02c2d50-mv2.avif",
    "alt": "Bailey, male Bichon puppy",
    "gallery": [
      "/media/fI-hlHuSwrRw/e5ae9b6384/27b888_8d87239e23854214a8718ef8f02c2d50-mv2.avif"
    ],
    "description": "Bailey has already found a loving forever family through TeddyPups U.A.E."
  },
  {
    "slug": "puppy",
    "name": "Maltipoo",
    "displayName": "Maltipoo",
    "breed": "Girl",
    "gender": "female",
    "genderLabel": "girl",
    "age": "3 months",
    "hasVideo": false,
    "videos": [],
    "available": false,
    "origin": "imported",
    "where": "TeddyPups",
    "doorColor": "#a24a1a",
    "imgPosition": {
      "x": "48.3%",
      "y": "31.3%"
    },
    "imgBgColor": "#182808",
    "image": "/media/Cl0B4v8U3Y-d/3dea5a9fec/27b888_1ae70e063fd7451a87d4dfe79794d58f-mv2.avif",
    "alt": "Female Maltipoo puppy",
    "gallery": [
      "/media/Cl0B4v8U3Y-d/3dea5a9fec/27b888_1ae70e063fd7451a87d4dfe79794d58f-mv2.avif"
    ],
    "description": "Maltipoo has already found a loving forever family through TeddyPups U.A.E."
  },
  {
    "slug": "maltipo",
    "name": "Poodle",
    "displayName": "Poodle",
    "breed": "Girl",
    "gender": "female",
    "genderLabel": "girl",
    "age": "3 months",
    "hasVideo": false,
    "videos": [],
    "available": false,
    "origin": "imported",
    "where": "TeddyPups",
    "doorColor": "#5a3a28",
    "imgPosition": {
      "x": "44.0%",
      "y": "32.8%"
    },
    "imgBgColor": "#d8d8d8",
    "image": "/media/sFgPBojUhFBo/5ac1429cf4/27b888_aa0ce426ca3848abbc7d695f8c818568-mv2.avif",
    "alt": "Female Poodle puppy",
    "gallery": [
      "/media/sFgPBojUhFBo/5ac1429cf4/27b888_aa0ce426ca3848abbc7d695f8c818568-mv2.avif"
    ],
    "description": "Poodle has already found a loving forever family through TeddyPups U.A.E."
  }
];

export const allPuppies: Puppy[] = [...puppies, ...goneHomePuppies];

export function getPuppyBySlug(slug: string): Puppy | undefined {
  return allPuppies.find((p) => p.slug === slug);
}

export const heroLineup = [
  { puppy: puppies[0], x: '9%',  w: '8.6rem',  peek: '0.62', tilt: '-5deg',   i: 0 },
  { puppy: puppies[1], x: '22%', w: '9.4rem',  peek: '0.78', tilt: '3deg',    i: 1 },
  { puppy: puppies[2], x: '35%', w: '8.9rem',  peek: '0.66', tilt: '-2.5deg', i: 2 },
  { puppy: puppies[3], x: '66%', w: '9.2rem',  peek: '0.70', tilt: '2.5deg',  i: 3 },
  { puppy: puppies[4], x: '79%', w: '9.0rem',  peek: '0.76', tilt: '-3deg',   i: 4 },
  { puppy: puppies[5], x: '91%', w: '8.4rem',  peek: '0.60', tilt: '5deg',    i: 5 },
];
