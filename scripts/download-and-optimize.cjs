const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');
const sharp = require('sharp');

const targetImages = [
  // HERO
  {
    folder: 'hero',
    name: 'homepage-hero-rural-community-telangana.webp',
    url: 'https://upload.wikimedia.org/wikipedia/commons/c/c5/India_-_Faces_-_Rural_women_driving_their_own_change_1_%282229752965%29.jpg',
    width: 1600,
    height: 900,
    fit: 'cover',
    title: 'Rural Women Community Development in India',
    license: 'CC BY 2.0',
    author: 'Meanest Indian / Wikimedia Commons',
    page: 'Home',
    section: 'Hero Section',
    desc: 'Rural Indian women gathered together representing community solidarity, empowerment, and grassroots leadership.'
  },
  {
    folder: 'hero',
    name: 'subpage-hero-rural-landscape.webp',
    url: 'https://upload.wikimedia.org/wikipedia/commons/c/cc/Sunrise_over_paddy_fields_with_palm_trees_in_rural_Telangana%2C_India.jpg',
    width: 1600,
    height: 600,
    fit: 'cover',
    title: 'Sunrise over paddy fields in rural Telangana',
    license: 'CC0 Public Domain',
    author: 'Wikimedia Commons',
    page: 'Subpages (About, Programs, Gallery, Stories, Donate, Contact)',
    section: 'Subpage Header Banners',
    desc: 'Panoramic sunrise over lush green paddy fields and palm trees in rural Telangana, India.'
  },

  // FOUNDER
  {
    folder: 'founder',
    name: 'founder-vennela-community.webp',
    url: 'https://upload.wikimedia.org/wikipedia/commons/c/cc/India_-_Faces_-_Rural_women_driving_their_own_change_2_%282229763779%29.jpg',
    width: 800,
    height: 1000,
    fit: 'cover',
    title: 'Rural Community Social Worker Representation',
    license: 'CC BY 2.0',
    author: 'Meanest Indian / Wikimedia Commons',
    page: 'Home, About Us',
    section: 'Founder Introduction',
    desc: 'Dignified rural social welfare activist representing grassroots service until official portrait is uploaded.'
  },

  // EDUCATION
  {
    folder: 'education',
    name: 'rural-children-classroom-studying.webp',
    url: 'https://upload.wikimedia.org/wikipedia/commons/b/bc/School_children_at_Nandikotkur_village_Andhra_Pradesh_India.jpg',
    width: 1000,
    height: 750,
    fit: 'cover',
    title: 'School children at Nandikotkur village studying',
    license: 'CC BY 2.0',
    author: 'flowcomm / Wikimedia Commons',
    page: 'Home, Programs, Child Education',
    section: 'Child Education Program Feature',
    desc: 'Village students seated in classroom studying with notebooks, learning actively.'
  },
  {
    folder: 'education',
    name: 'teacher-mentoring-village-students.webp',
    url: 'https://upload.wikimedia.org/wikipedia/commons/f/f3/Mentoring_School_Childrens.jpg',
    width: 1000,
    height: 750,
    fit: 'cover',
    title: 'Mentoring School Children in Classroom',
    license: 'CC BY-SA 4.0',
    author: 'Rakesh Shende / Wikimedia Commons',
    page: 'Child Education',
    section: 'Teaching & Mentorship Support',
    desc: 'Educator mentoring rural school children in classroom, providing individual guidance.'
  },
  {
    folder: 'education',
    name: 'school-kit-books-distribution.webp',
    url: 'https://upload.wikimedia.org/wikipedia/commons/a/a0/Distribution_of_Books_and_Notebooks_to_Government_School_Students_in_India_%282009%29.jpg',
    width: 1000,
    height: 750,
    fit: 'cover',
    title: 'Distribution of Books and Notebooks to Government School Students',
    license: 'CC BY-SA 4.0',
    author: 'Kalyan Kanuri / Wikimedia Commons',
    page: 'Child Education',
    section: 'Learning Material & School Kit Distribution',
    desc: 'Students receiving notebooks and educational materials to support their ongoing studies.'
  },

  // FOOD SUPPORT
  {
    folder: 'food-support',
    name: 'food-distribution-community-meals.webp',
    url: 'https://upload.wikimedia.org/wikipedia/commons/9/92/Food_distribution_to_poor_people_on_the_famous_gwarighat_of_MADHYA_PRADESH.jpg',
    width: 1000,
    height: 750,
    fit: 'cover',
    title: 'Food distribution to poor people by volunteers',
    license: 'CC BY-SA 4.0',
    author: 'Prajwal Soni / Wikimedia Commons',
    page: 'Home, Programs, Food Support',
    section: 'Food Assistance Program Feature',
    desc: 'Volunteers distributing freshly prepared meals to needy families and individuals.'
  },
  {
    folder: 'food-support',
    name: 'elderly-food-assistance-ration.webp',
    url: 'https://upload.wikimedia.org/wikipedia/commons/1/1e/Students_receiving_mid_day_meals_at_Vaithi_Kuppam_Tsunami_hit_village_in_Pondicherry.jpg',
    width: 1000,
    height: 750,
    fit: 'cover',
    title: 'Serving wholesome meals to needy community members',
    license: 'GODL-India',
    author: 'Government of India (GODL) / Wikimedia Commons',
    page: 'Food Support',
    section: 'Community Meal Service',
    desc: 'Community meal assistance provided to vulnerable and elderly village residents.'
  },
  {
    folder: 'food-support',
    name: 'community-kitchen-nutrition.webp',
    url: 'https://upload.wikimedia.org/wikipedia/commons/4/42/Mid_day_meal.jpg',
    width: 1000,
    height: 750,
    fit: 'cover',
    title: 'Nutritious mid-day meal served to children',
    license: 'CC BY-SA 4.0',
    author: 'Anweshabandyopadhyay / Wikimedia Commons',
    page: 'Food Support',
    section: 'Nutrition and Meal Distribution',
    desc: 'Wholesome, hot nutritional meals being served to rural children.'
  },

  // ELDERLY CARE
  {
    folder: 'elderly-care',
    name: 'indian-old-age-home-care.webp',
    url: 'https://upload.wikimedia.org/wikipedia/commons/7/70/OLD_AGE_HOME_SAILINGI_ADILABAD.jpg',
    width: 1000,
    height: 750,
    fit: 'cover',
    title: 'Old Age Home Sailingi Adilabad Telangana',
    license: 'CC0 Public Domain',
    author: 'Wikimedia Commons',
    page: 'Home, Programs, Old Age Home',
    section: 'Elderly Care Program Feature',
    desc: 'Senior citizen care home in Adilabad district, Telangana, providing shelter and security.'
  },
  {
    folder: 'elderly-care',
    name: 'elderly-support-medical-care.webp',
    url: 'https://upload.wikimedia.org/wikipedia/commons/d/d1/Old_age_home_in_Vuyyuru.jpg',
    width: 1000,
    height: 750,
    fit: 'cover',
    title: 'Old age home resident care in Vuyyuru',
    license: 'CC BY 4.0',
    author: 'Adityamadhav83 / Wikimedia Commons',
    page: 'Old Age Home',
    section: 'Healthcare & Compassionate Care',
    desc: 'Dedicated shelter facility caring for elderly citizens with daily support and healthcare.'
  },
  {
    folder: 'elderly-care',
    name: 'elderly-companionship-activities.webp',
    url: 'https://upload.wikimedia.org/wikipedia/commons/3/30/Light_old_age_home_4.jpg',
    width: 1000,
    height: 750,
    fit: 'cover',
    title: 'Companionship and community among elders in care home',
    license: 'CC BY-SA 4.0',
    author: 'Biswarup Ganguly / Wikimedia Commons',
    page: 'Old Age Home',
    section: 'Daily Life & Emotional Well-being',
    desc: 'Elders sharing peaceful companionship and daily recreational time together.'
  },

  // WOMEN EMPOWERMENT
  {
    folder: 'women-empowerment',
    name: 'women-tailoring-training-sewing-machines.webp',
    url: 'https://upload.wikimedia.org/wikipedia/commons/d/d7/Sunaina_Samriddhi_Foundation_Sewing_Machine_operator_Training_under_PMKVY.jpg',
    width: 1000,
    height: 750,
    fit: 'cover',
    title: 'Women Sewing Machine Operator Skill Training',
    license: 'CC BY-SA 4.0',
    author: 'Sunaina samriddhi foundation / Wikimedia Commons',
    page: 'Home, Programs, Women Empowerment',
    section: 'Women Empowerment Program Feature',
    desc: 'Rural women receiving professional tailoring and stitching machine operator training.'
  },
  {
    folder: 'women-empowerment',
    name: 'women-stitching-garments-cutting.webp',
    url: 'https://upload.wikimedia.org/wikipedia/commons/3/38/02_ARPAN_BASU_CHOWDHURY_HAPPINESS_IS_A_STATE_OF_MIND_2024.jpg',
    width: 1000,
    height: 750,
    fit: 'cover',
    title: 'Rural woman tailor working on sewing machine',
    license: 'CC BY-SA 4.0',
    author: 'Arpan Basu Chowdhury / Wikimedia Commons',
    page: 'Women Empowerment',
    section: 'Garment Making & Tailoring Skills',
    desc: 'Skilled rural woman tailor crafting garments with precision on a sewing machine.'
  },
  {
    folder: 'women-empowerment',
    name: 'women-self-help-enterprise.webp',
    url: 'https://upload.wikimedia.org/wikipedia/commons/8/86/Sunaina_samriddhi_foundation_Apparel_lab_at_Junagarh.jpg',
    width: 1000,
    height: 750,
    fit: 'cover',
    title: 'Apparel lab and garment production unit',
    license: 'CC BY-SA 4.0',
    author: 'Sunaina samriddhi foundation / Wikimedia Commons',
    page: 'Women Empowerment',
    section: 'Micro-Enterprise & Production Cooperative',
    desc: 'Vocational apparel lab empowering women through collective stitching and garment work.'
  },

  // RURAL DEVELOPMENT
  {
    folder: 'rural-development',
    name: 'rural-farming-development-india.webp',
    url: 'https://upload.wikimedia.org/wikipedia/commons/0/03/Women_Farmers_Sowing_in_Karnataka%2C_India.jpg',
    width: 1000,
    height: 750,
    fit: 'cover',
    title: 'Women farmers sowing seeds in rural India',
    license: 'CC BY-SA 4.0',
    author: 'Brijesh Kumar / Wikimedia Commons',
    page: 'Home, Programs, Rural Development',
    section: 'Rural Development Program Feature',
    desc: 'Rural women farmers engaged in agricultural sowing, supporting food security and livelihoods.'
  },
  {
    folder: 'rural-development',
    name: 'village-water-sanitation-project.webp',
    url: 'https://upload.wikimedia.org/wikipedia/commons/9/94/A_child_pumping_water.jpg',
    width: 1000,
    height: 750,
    fit: 'cover',
    title: 'Village drinking water hand pump infrastructure',
    license: 'CC BY-SA 3.0',
    author: 'Yann Forget / Wikimedia Commons',
    page: 'Rural Development',
    section: 'Clean Water & Community Infrastructure',
    desc: 'Rural hand pump infrastructure providing clean drinking water access in village community.'
  },
  {
    folder: 'rural-development',
    name: 'tree-plantation-environment-drive.webp',
    url: 'https://upload.wikimedia.org/wikipedia/commons/e/eb/Vice_Admiral_Ajit_Kumar_P_watering_a_sapling_after_planting_it_during_a_tree_plantation_drive.jpg',
    width: 1000,
    height: 750,
    fit: 'cover',
    title: 'Tree sapling plantation and environmental drive',
    license: 'GODL-India',
    author: 'Government of India (GODL) / Wikimedia Commons',
    page: 'Rural Development',
    section: 'Green Village & Environmental Action',
    desc: 'Community tree plantation drive encouraging rural greenery and environmental sustainability.'
  },

  // GOVERNMENT INITIATIVES
  {
    folder: 'government-initiatives',
    name: 'welfare-awareness-camp-telangana.webp',
    url: 'https://upload.wikimedia.org/wikipedia/commons/c/ca/Women_self_help_group_foundation.jpg',
    width: 1000,
    height: 750,
    fit: 'cover',
    title: 'Rural women self-help group welfare awareness meeting',
    license: 'CC BY-SA 4.0',
    author: 'Arunvelu / Wikimedia Commons',
    page: 'Home, Programs, Government Initiatives',
    section: 'Social Welfare Awareness Outreach',
    desc: 'Rural women gathering for a grassroots welfare awareness and empowerment meeting.'
  },
  {
    folder: 'government-initiatives',
    name: 'health-sanitation-outreach.webp',
    url: 'https://upload.wikimedia.org/wikipedia/commons/9/90/National_Rural_Health_Mission_team_organised_a_free_Health_Camp_during_the_Bharat_Nirman_Public_Information_Campaign_at_New_Khawlek_Village_in_Lunglei_Dist%2C_Mizoram_on_February_22%2C_2013.jpg',
    width: 1000,
    height: 750,
    fit: 'cover',
    title: 'Free Health Camp during Rural Public Information Campaign',
    license: 'GODL-India',
    author: 'Government of India (GODL) / Wikimedia Commons',
    page: 'Government Initiatives',
    section: 'Primary Health & Sanitation Camps',
    desc: 'Documented public health camp providing medical checkups to village residents.'
  },

  // SUCCESS STORIES
  {
    folder: 'success-stories',
    name: 'story-renuka-tailoring-entrepreneur.webp',
    url: 'https://upload.wikimedia.org/wikipedia/commons/a/a3/India_-_Varanasi_tailor_sewing_machine_-_1093.jpg',
    width: 800,
    height: 800,
    fit: 'cover',
    title: 'Independent Tailor Artisan at Work',
    license: 'CC BY-SA 2.0',
    author: 'Jorge Royan / Wikimedia Commons',
    page: 'Home, Success Stories',
    section: 'Renuka - Tailoring Micro-Entrepreneur',
    desc: 'Dedicated tailoring artisan skilled in sewing and custom garment stitching.'
  },
  {
    folder: 'success-stories',
    name: 'story-sai-teja-student-achievement.webp',
    url: 'https://upload.wikimedia.org/wikipedia/commons/8/84/India_-_Faces_-_rural_kids_on_their_way_to_school_%282832084021%29.jpg',
    width: 800,
    height: 800,
    fit: 'cover',
    title: 'Rural students on their way to school with bright smiles',
    license: 'CC BY 2.0',
    author: 'Meanest Indian / Wikimedia Commons',
    page: 'Home, Success Stories',
    section: 'Sai Teja - Educational Progress',
    desc: 'Bright rural student smiling on the way to school, eager to pursue education.'
  },
  {
    folder: 'success-stories',
    name: 'story-ramaiah-elderly-dignity.webp',
    url: 'https://upload.wikimedia.org/wikipedia/commons/7/77/Elderly_man_in_traditional_turban_and_shawl_in_rural_India.jpg',
    width: 800,
    height: 800,
    fit: 'cover',
    title: 'Elderly man in traditional attire in rural India',
    license: 'CC BY-SA 4.0',
    author: 'Jk2710 / Wikimedia Commons',
    page: 'Home, Success Stories',
    section: 'Ramaiah - Dignity in Care',
    desc: 'Dignified rural senior with gentle, warm smile reflecting peace and respectful care.'
  },

  // GALLERY
  {
    folder: 'gallery',
    name: 'gallery-education-reading.webp',
    url: 'https://upload.wikimedia.org/wikipedia/commons/4/40/Indo-German_School%2C_Nelavoy_18.jpg',
    width: 1000,
    height: 750,
    fit: 'cover',
    title: 'Primary school classroom in Nelavoy Andhra Pradesh',
    license: 'CC BY-SA 4.0',
    author: 'Nelavoy School Project / Wikimedia Commons',
    page: 'Home, Gallery',
    section: 'Gallery - Education',
    desc: 'Students engaged in classroom reading and academic instruction.'
  },
  {
    folder: 'gallery',
    name: 'gallery-women-tailoring-close.webp',
    url: 'https://upload.wikimedia.org/wikipedia/commons/d/d6/India_-_Varanasi_sewing_machine_-_2878.jpg',
    width: 1000,
    height: 750,
    fit: 'cover',
    title: 'Artisan tailor operating sewing machine',
    license: 'CC BY-SA 2.0',
    author: 'Jorge Royan / Wikimedia Commons',
    page: 'Home, Gallery',
    section: 'Gallery - Women Empowerment',
    desc: 'Close-up of artisan guiding fabric through sewing machine stitch line.'
  },
  {
    folder: 'gallery',
    name: 'gallery-food-serving-children.webp',
    url: 'https://upload.wikimedia.org/wikipedia/commons/5/5f/The_Children_being_served_the_food_under_the_Mid-day_Meal_Scheme_at_a_primary_school%2C_Wokha_district_in_Nagaland.jpg',
    width: 1000,
    height: 750,
    fit: 'cover',
    title: 'Children being served mid-day nutrition meal',
    license: 'GODL-India',
    author: 'Government of India (GODL) / Wikimedia Commons',
    page: 'Home, Gallery',
    section: 'Gallery - Food Support',
    desc: 'Serving hot, nutritious meals to young students in primary school.'
  },
  {
    folder: 'gallery',
    name: 'gallery-elderly-gentle-care.webp',
    url: 'https://upload.wikimedia.org/wikipedia/commons/6/6c/Taki_old_age_Home_%22ABAKASH%22.jpg',
    width: 1000,
    height: 750,
    fit: 'cover',
    title: 'Elderly care shelter and companionship',
    license: 'CC BY-SA 4.0',
    author: 'Sujay25 / Wikimedia Commons',
    page: 'Home, Gallery',
    section: 'Gallery - Elderly Care',
    desc: 'Seniors sharing conversation and peaceful living at care home.'
  },
  {
    folder: 'gallery',
    name: 'gallery-village-greenery-farming.webp',
    url: 'https://upload.wikimedia.org/wikipedia/commons/8/8a/Fields_at_Pamulapalli_village_near_Manuguru_in_Khammam_district.jpg',
    width: 1000,
    height: 750,
    fit: 'cover',
    title: 'Fields at Pamulapalli village Khammam Telangana',
    license: 'CC BY-SA 3.0',
    author: 'Adityamadhav83 / Wikimedia Commons',
    page: 'Home, Gallery',
    section: 'Gallery - Rural Development',
    desc: 'Lush agricultural fields in Khammam district, Telangana.'
  },
  {
    folder: 'gallery',
    name: 'gallery-community-gathering.webp',
    url: 'https://upload.wikimedia.org/wikipedia/commons/9/9d/A_meeting_of_Chinmaya_Organisation_for_Rural_Development_CORD%2C_at_Siruvani%2C_Coimbatore.jpg',
    width: 1000,
    height: 750,
    fit: 'cover',
    title: 'Rural development community council meeting',
    license: 'CC BY-SA 2.0',
    author: 'Chinmaya Mission / Wikimedia Commons',
    page: 'Home, Gallery',
    section: 'Gallery - Community Work',
    desc: 'Community members gathering under shade for grassroots development discussion.'
  },
  {
    folder: 'gallery',
    name: 'gallery-classroom-learning.webp',
    url: 'https://upload.wikimedia.org/wikipedia/commons/f/fc/The_Smiling_Beauties.jpg',
    width: 1000,
    height: 750,
    fit: 'cover',
    title: 'Smiling school students in classroom',
    license: 'CC BY-SA 4.0',
    author: 'Sreejithk2000 / Wikimedia Commons',
    page: 'Home, Gallery',
    section: 'Gallery - Education',
    desc: 'Smiling, joyful students in classroom celebrating education.'
  },
  {
    folder: 'gallery',
    name: 'gallery-women-embroidery-craft.webp',
    url: 'https://upload.wikimedia.org/wikipedia/commons/2/2e/A_woman_crafting_embroidery_%28West_Bengal%2C_India%2C_2011%29.jpg',
    width: 1000,
    height: 750,
    fit: 'cover',
    title: 'Rural woman crafting intricate embroidery',
    license: 'CC BY-SA 4.0',
    author: 'Yann Forget / Wikimedia Commons',
    page: 'Home, Gallery',
    section: 'Gallery - Women Handicrafts',
    desc: 'Skilled hands performing delicate textile embroidery needlework.'
  },

  // DONATION IMPACT
  {
    folder: 'donation',
    name: 'donation-impact-children-elders.webp',
    url: 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Aadiwasi_village_smilling_faces.jpg',
    width: 1200,
    height: 800,
    fit: 'cover',
    title: 'Village smiling faces reflecting compassion and support',
    license: 'CC BY-SA 4.0',
    author: 'Soman / Wikimedia Commons',
    page: 'Donate Us, Donation CTA Banners',
    section: 'Donation Impact Call-To-Action',
    desc: 'Village children smiling with radiant hope, showing the direct impact of donations.'
  },

  // VOLUNTEERS
  {
    folder: 'volunteers',
    name: 'indian-ngo-volunteers-community.webp',
    url: 'https://upload.wikimedia.org/wikipedia/commons/9/9c/Helping_Hand_Volunteer_02.jpg',
    width: 1000,
    height: 750,
    fit: 'cover',
    title: 'NGO volunteers serving community with dedicated hands',
    license: 'CC BY-SA 4.0',
    author: 'Helping Hand Foundation / Wikimedia Commons',
    page: 'Contact and Volunteer',
    section: 'Volunteer Involvement',
    desc: 'Volunteers working together with dedication in community welfare outreach.'
  }
];

function downloadUrl(url) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http;
    const req = protocol.get(url, { headers: { 'User-Agent': 'VennelaDevelopmentSociety/1.0 (info@venneladev.org)' } }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        let redirectUrl = res.headers.location;
        if (!redirectUrl.startsWith('http')) {
          const u = new URL(url);
          redirectUrl = u.origin + redirectUrl;
        }
        return downloadUrl(redirectUrl).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        return reject(new Error(`Failed to download ${url}: HTTP status ${res.statusCode}`));
      }
      const chunks = [];
      res.on('data', chunk => chunks.push(chunk));
      res.on('end', () => resolve(Buffer.concat(chunks)));
    });
    req.on('error', reject);
  });
}

async function run() {
  const baseDir = path.resolve(__dirname, '..', 'public', 'assets', 'images');
  console.log('Target Base Directory:', baseDir);

  // 1. Process Logo
  const logoSrc = path.resolve(__dirname, '..', 'public', 'images', 'Vennela Rural Development Emblemlogo.png');
  const logoDestDir = path.join(baseDir, 'logo');
  if (!fs.existsSync(logoDestDir)) fs.mkdirSync(logoDestDir, { recursive: true });

  if (fs.existsSync(logoSrc)) {
    console.log('\n--- Processing Official Emblem Logo ---');
    const logoPngDest = path.join(logoDestDir, 'vennela-logo.png');
    const logoWebpDest = path.join(logoDestDir, 'vennela-logo.webp');
    fs.copyFileSync(logoSrc, logoPngDest);
    console.log('Copied PNG logo to:', logoPngDest);
    await sharp(logoPngDest).resize(600, 600, { fit: 'inside', withoutEnlargement: true }).webp({ quality: 90 }).toFile(logoWebpDest);
    console.log('Generated WebP logo to:', logoWebpDest);
  }

  // 2. Download and Optimize all 33 images
  console.log(`\n--- Downloading and Optimizing ${targetImages.length} Images ---`);
  let successCount = 0;
  let failCount = 0;

  for (let i = 0; i < targetImages.length; i++) {
    const item = targetImages[i];
    const outDir = path.join(baseDir, item.folder);
    if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

    const finalPath = path.join(outDir, item.name);
    console.log(`\n[${i + 1}/${targetImages.length}] Fetching: ${item.name} (${item.folder})`);
    console.log(`  Source: ${item.url}`);

    try {
      const buffer = await downloadUrl(item.url);
      console.log(`  Downloaded: ${(buffer.length / 1024).toFixed(1)} KB. Optimizing with sharp...`);
      await sharp(buffer)
        .resize(item.width, item.height, { fit: item.fit, position: 'center' })
        .webp({ quality: 85 })
        .toFile(finalPath);

      const stats = fs.statSync(finalPath);
      console.log(`  Saved to: ${finalPath} (${(stats.size / 1024).toFixed(1)} KB)`);
      successCount++;
    } catch (err) {
      console.error(`  ERROR downloading ${item.name}:`, err.message);
      failCount++;
    }
  }

  console.log(`\n========================================`);
  console.log(`Completed: ${successCount} succeeded, ${failCount} failed.`);
  console.log(`========================================`);
}

run().catch(console.error);
