<?php

namespace Database\Seeders;

use App\Models\Branch;
use App\Models\BranchMenu;
use App\Models\Menu;
use App\Models\MenuCategory;
use Illuminate\Database\Seeder;

class MenuSeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            ['name' => 'Coffee', 'sort_order' => 1],
            ['name' => 'Non-Coffee', 'sort_order' => 2],
            ['name' => 'Main Course', 'sort_order' => 3],
            ['name' => 'Snacks & Dessert', 'sort_order' => 4],
        ];

        $categoryMap = [];
        foreach ($categories as $cat) {
            $record = MenuCategory::updateOrCreate(
                ['name' => $cat['name']],
                ['sort_order' => $cat['sort_order']],
            );
            $categoryMap[$cat['name']] = $record->id;
        }

        $items = [
            // Coffee
            [
                'category' => 'Coffee',
                'name' => 'Es Kopi Susu Walking Drums',
                'description' => 'Double ristretto house blend, susu segar, dan gula aren organik.',
                'default_price' => 38000,
                'tag' => 'signature',
            ],
            [
                'category' => 'Coffee',
                'name' => 'Cappuccino',
                'description' => 'Espresso arabika pilihan dengan microfoam susu hangat yang seimbang.',
                'default_price' => 42000,
                'tag' => 'none',
            ],
            [
                'category' => 'Coffee',
                'name' => 'Iced Americano',
                'description' => 'Double shot espresso disajikan dingin dengan air mineral.',
                'default_price' => 35000,
                'tag' => 'none',
            ],
            [
                'category' => 'Coffee',
                'name' => 'Manual Brew V60',
                'description' => 'Seduhan filter single origin Nusantara (Gayo, Toraja, atau Kintamani).',
                'default_price' => 45000,
                'tag' => 'signature',
            ],
            [
                'category' => 'Coffee',
                'name' => 'Salted Caramel Latte',
                'description' => 'Espresso, susu segar, dan saus karamel mentega asin buatan dapur.',
                'default_price' => 46000,
                'tag' => 'new',
            ],

            // Non-Coffee
            [
                'category' => 'Non-Coffee',
                'name' => 'Uji Matcha Latte',
                'description' => 'Ceremonial grade matcha dengan susu segar, tersedia panas atau dingin.',
                'default_price' => 46000,
                'tag' => 'signature',
            ],
            [
                'category' => 'Non-Coffee',
                'name' => 'Dark Belgian Chocolate',
                'description' => 'Cokelat hitam 70% pekat dengan tekstur lembut dan tidak terlalu manis.',
                'default_price' => 44000,
                'tag' => 'none',
            ],
            [
                'category' => 'Non-Coffee',
                'name' => 'Lychee Rose Iced Tea',
                'description' => 'Teh hitam seduh dingin dengan buah leci segar dan aroma mawar ringan.',
                'default_price' => 38000,
                'tag' => 'none',
            ],
            [
                'category' => 'Non-Coffee',
                'name' => 'Tropical Calamansi Cooler',
                'description' => 'Perasan jeruk kasturi, daun mint, madu hutan, dan soda dingin.',
                'default_price' => 40000,
                'tag' => 'new',
            ],

            // Main Course
            [
                'category' => 'Main Course',
                'name' => 'Nasi Goreng Kampung WD',
                'description' => 'Nasi goreng bumbu ulek tradisional, ayam suwir, telur mata sapi, dan acar.',
                'default_price' => 68000,
                'tag' => 'signature',
            ],
            [
                'category' => 'Main Course',
                'name' => 'Ayam Sambal Matah Rice Bowl',
                'description' => 'Ayam goreng renyah dengan sambal matah segar khas Bali dan nasi hangat.',
                'default_price' => 65000,
                'tag' => 'spicy',
            ],
            [
                'category' => 'Main Course',
                'name' => 'Sop Buntut Patiunus',
                'description' => 'Buntut sapi rebus empuk berkuah rempah bening, emping, sambal hijau, dan nasi.',
                'default_price' => 118000,
                'tag' => 'signature',
            ],
            [
                'category' => 'Main Course',
                'name' => 'Spaghetti Aglio e Olio Mushroom',
                'description' => 'Pasta al dente ditumis minyak zaitun, bawang putih panggang, cabai, dan jamur.',
                'default_price' => 64000,
                'tag' => 'vegetarian',
            ],
            [
                'category' => 'Main Course',
                'name' => 'Wood-Fired Margherita Pizza',
                'description' => 'Adonan sourdough tipis, saus tomat San Marzano, mozzarella, dan daun basil.',
                'default_price' => 88000,
                'tag' => 'vegetarian',
            ],
            [
                'category' => 'Main Course',
                'name' => 'Iga Bakar Madu',
                'description' => 'Iga sapi bakar bumbu kecap madu, sambal terasi, kuah kaldu, dan nasi putih.',
                'default_price' => 125000,
                'tag' => 'spicy',
            ],

            // Snacks & Dessert
            [
                'category' => 'Snacks & Dessert',
                'name' => 'Pisang Goreng Gula Aren',
                'description' => 'Pisang kepok goreng renyah dengan saus gula aren dan taburan kelapa sangrai.',
                'default_price' => 42000,
                'tag' => 'signature',
            ],
            [
                'category' => 'Snacks & Dessert',
                'name' => 'Truffle Parmesan Fries',
                'description' => 'Kentang goreng potongan tebal dengan minyak truffle dan keju parmesan.',
                'default_price' => 48000,
                'tag' => 'vegetarian',
            ],
            [
                'category' => 'Snacks & Dessert',
                'name' => 'Singkong Goreng Keju',
                'description' => 'Singkong empuk bumbu bawang ketumbar disajikan dengan keju parut.',
                'default_price' => 38000,
                'tag' => 'none',
            ],
            [
                'category' => 'Snacks & Dessert',
                'name' => 'Burnt Basque Cheesecake',
                'description' => 'Cheesecake panggang karamel bagian luar dengan tekstur lembut di dalam.',
                'default_price' => 54000,
                'tag' => 'new',
            ],
        ];

        $diningBranches = Branch::whereIn('type', ['main', 'sub_brand'])->get();

        foreach ($items as $item) {
            $menu = Menu::updateOrCreate(
                ['name' => $item['name']],
                [
                    'category_id' => $categoryMap[$item['category']],
                    'description' => $item['description'],
                    'default_price' => $item['default_price'],
                    'tag' => $item['tag'],
                    'is_active' => true,
                ],
            );

            foreach ($diningBranches as $branch) {
                $customPrice = null;
                $isAvailable = true;

                // Realistic branch-specific adjustments
                if ($branch->slug === 'ancol') {
                    $customPrice = $item['default_price'] + 5000;
                } elseif ($branch->slug === 'depok') {
                    $customPrice = max(25000, $item['default_price'] - 3000);
                }

                // Mark a couple items Sold Out on specific branches so toggle UI & public indicator show realistic state
                if ($branch->slug === 'patiunus' && $item['name'] === 'Burnt Basque Cheesecake') {
                    $isAvailable = false;
                }
                if ($branch->slug === 'depok' && $item['name'] === 'Sop Buntut Patiunus') {
                    $isAvailable = false;
                }

                BranchMenu::updateOrCreate(
                    [
                        'branch_id' => $branch->id,
                        'menu_id' => $menu->id,
                    ],
                    [
                        'custom_price' => $customPrice,
                        'is_available' => $isAvailable,
                    ],
                );
            }
        }
    }
}
