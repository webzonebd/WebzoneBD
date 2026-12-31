<?php

namespace Database\Seeders;

use App\Models\Product;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $products = [
            [
                'code' => 'prod-1',
                'slug' => Str::slug('ZoneCart Multi-Vendor Laravel E-commerce Script'),
                'name' => 'ZoneCart - Multi-Vendor Laravel E-commerce Script',
                'name_bn' => 'জোনকার্ট - মাল্টি-ভেন্ডর লারাভেল ই-কমার্স স্ক্রিপ্ট',
                'name_ar' => 'ZoneCart - سكربت لارافيل للتجارة الإلكترونية متعدد التجار',
                'category' => 'laravel',
                'price' => 49.00,
                'discount_price' => 29.00,
                'rating' => 4.90,
                'reviews_count' => 42,
                'description' => 'ZoneCart is a highly optimized, fully responsive multi-vendor e-commerce platform built with Laravel latest version. Includes powerful admin panel, vendor management, multiple payment gateways, and order SMS notifications.',
                'description_bn' => 'জোনকার্ট হচ্ছে লারাভেল দিয়ে তৈরি একটি হাই-পারফরম্যান্স মাল্টি-ভেন্ডর ই-কমার্স স্ক্রিপ্ট। এতে রয়েছে অ্যাডমিন প্যানেল, ভেন্ডর ম্যানেজমেন্ট এবং পেমেন্ট গেটওয়ে ইন্টিগ্রেশন।',
                'description_ar' => 'ZoneCart هي منصة تجارة إلكترونية متعددة التجار متطورة ومحسنة للغاية تم إنشاؤها باستخدام أحدث إصدار من Laravel.',
                'features' => [
                    'Laravel 11 & Tailwind CSS Structure',
                    'SSLCommerz, bKash, Stripe, PayPal integrated',
                    'Robust Admin, Vendor, and Customer Dashboards',
                    'SEO Friendly Slug & Structured Schema Markup',
                    'Fast API for Android/iOS mobile application support',
                ],
                'features_bn' => [
                    'লারাভেল ১১ এবং টেইলউইন্ড সিএসএস আর্কিটেকচার',
                    'এসএসএলকমার্জ, বিকাশ, স্ট্রাইপ এবং পে-পাল যুক্ত করা',
                    'অ্যাডমিন, ভেন্ডর এবং কাস্টমার ড্যাশবোর্ড',
                    'এসইও ফ্রেন্ডলি ইউআরএল এবং স্কিমা মার্কআপ',
                    'মোবাইল অ্যাপের জন্য ফাস্ট এপিআই সাপোর্ট',
                ],
                'features_ar' => [
                    'هيكل Laravel 11 و Tailwind CSS',
                    'بوابات مدمجة: bKash و SSLCommerz و Stripe و PayPal',
                    'لوحات تحكم متطورة للمسؤول والبائعين والعملاء',
                ],
                'image' => 'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=800&q=80',
                'demo_url' => 'https://demo.webzonebd.com/zonecart',
                'download_url' => 'https://webzonebd.com/downloads/zonecart-v2.zip',
                'tags' => ['Laravel', 'E-commerce', 'Multi-vendor', 'PHP Script'],
                'views' => 1240,
                'badge' => 'Best Seller',
                'is_featured' => true,
                'is_best_seller' => true,
            ],
            [
                'code' => 'prod-2',
                'slug' => Str::slug('WebNews Premium News Magazine WordPress Theme'),
                'name' => 'WebNews - Premium News & Magazine WordPress Theme',
                'name_bn' => 'ওয়েবনিউজ - প্রিমিয়াম নিউজ পোর্টাল ওয়ার্ডপ্রেস থিম',
                'name_ar' => 'WebNews - قالب ووردبريس مميز للأخبار والمجلات',
                'category' => 'wordpress',
                'price' => 39.00,
                'discount_price' => 24.00,
                'rating' => 4.80,
                'reviews_count' => 28,
                'description' => 'WebNews is a premium, elementor-powered news and responsive magazine WordPress theme. It loads in under 1 second, fully optimized for Google AdSense and social integrations.',
                'description_bn' => 'ওয়েবনিউজ হলো একটি এলিমেন্টর দ্বারা চালিত প্রিমিয়াম নিউজ পোর্টাল ওয়ার্ডপ্রেস থিম। এটি গুগলের অ্যাডসেন্স ও সোশাল মিডিয়া ফ্রেন্ডলি।',
                'description_ar' => 'WebNews هو قالب ووردبريس متميز للأخبار والمجلات يعمل بواسطة Elementor.',
                'features' => [
                    'Ready-to-use custom news layouts',
                    'Optimized Google AdSense spaces and CTR',
                    'Super fast loading under 1 second',
                    'One-click demo install capabilities',
                ],
                'features_bn' => [
                    'রেডি-টু-ইউজ নিউজ লেআউট ও কাস্টম উইজেট',
                    'গুগল অ্যাডসেন্সের জন্য মানসম্মত বিজ্ঞাপন প্লেসমেন্ট',
                    '১ সেকেন্ডের নিচে সুপার ফাস্ট লোডিং স্পিড',
                    'এক ক্লিকেই ডেমো ইমপোর্ট করার সুবিধা',
                ],
                'features_ar' => [
                    'تنسيقات أخبار مخصصة وجاهزة للاستخدام',
                    'أماكن إعلانات محسّنة لجوجل أدسنس',
                ],
                'image' => 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&w=800&q=80',
                'demo_url' => 'https://demo.webzonebd.com/webnews',
                'download_url' => 'https://webzonebd.com/downloads/webnews-wp-theme.zip',
                'tags' => ['WordPress', 'News', 'Magazine', 'Elementor Theme'],
                'views' => 940,
                'badge' => 'Trending',
                'is_trending' => true,
            ],
            [
                'code' => 'prod-3',
                'slug' => Str::slug('BloggerSpot Responsive Modern Personal Blogger Template'),
                'name' => 'BloggerSpot - Responsive Modern Personal Blogger Template',
                'name_bn' => 'ব্লগারস্পট - রেসপনসিভ আধুনিক পার্সোনাল ব্লগার টেমপ্লেট',
                'name_ar' => 'BloggerSpot - قالب بلوجر شخصي وعصري متجاوب',
                'category' => 'blogger',
                'price' => 15.00,
                'discount_price' => 9.00,
                'rating' => 4.70,
                'reviews_count' => 33,
                'description' => 'BloggerSpot is a premium UI-focused, clean portfolio and personal blog template for Google Blogspot. Extremely lightweight and loads instantly on mobile connections.',
                'description_bn' => 'ব্লগারস্পট হলো ব্লগার প্ল্যাটফর্মের জন্য একটি প্রিমিয়াম থিম। এটি খুবই ফ্রেন্ডলি এবং ৩জি/৪জি নেটওয়ার্কেও দ্রুত লোড হতে সক্ষম।',
                'description_ar' => 'قالب BloggerSpot هو قالب بلوجر احترافي ومدونة شخصية نظيفة متجاوبة مع الهواتف.',
                'features' => [
                    'Layout v3 with Custom Widgets support',
                    'Fully Responsive Grid & Clean Typography',
                    'SEO Meta Tags & Schema Configured',
                    'Fast dark-mode toggle action button',
                    'Structured FAQ and breadcrumbs widgets',
                ],
                'features_bn' => [
                    'কাস্টম উইজেট সুবিধা সহ লেআউট ভার্সন ৩',
                    'ফুল রেসপনসিভ গ্রিড এবং প্রিমিয়াম টাইপোগ্রাফি',
                    'এসইও মেটা ট্যাগ এবং স্কিমা কনফিগার করা',
                    'সহজ ডার্ক মোড টগল অ্যাকশন বাটন',
                ],
                'features_ar' => [
                    'مخطط الإصدار 3 مع دعم الأدوات المخصصة',
                    'شبكة متجاوبة بالكامل وتنسيق خطوط نظيف',
                ],
                'image' => 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=800&q=80',
                'demo_url' => 'https://demo.webzonebd.com/bloggerspot',
                'download_url' => 'https://webzonebd.com/downloads/bloggerspot-blogger.xml',
                'tags' => ['Blogger', 'Blogspot', 'Responsive Theme', 'Blogging'],
                'views' => 1560,
                'badge' => 'Featured',
                'is_featured' => true,
            ],
            [
                'code' => 'prod-4',
                'slug' => Str::slug('SchoolZone Ultimate School College Management System PHP'),
                'name' => 'SchoolZone - Ultimate School/College Management System PHP',
                'name_bn' => 'স্কুলজোন - স্কুল ও কলেজ ব্যবস্থাপনা সিস্টেম পিএইচপি স্ক্রিপ্ট',
                'name_ar' => 'SchoolZone - نظام إدارة المدارس والكليات المتكامل PHP',
                'category' => 'php',
                'price' => 59.00,
                'discount_price' => 35.00,
                'rating' => 4.95,
                'reviews_count' => 56,
                'description' => 'SchoolZone is a complete PHP solution for educational institutes covering student databases, marks management, fee collection, online classes, parent portals, and SMS reporting.',
                'description_bn' => 'স্কুলজোন হলো শিক্ষা প্রতিষ্ঠানের জন্য পূর্ণাঙ্গ পিএইচপি স্ক্রিপ্ট। এতে স্টুডেন্ট ডাটাবেজ, রেজাল্ট শিট, ফি ড্যাশবোর্ড এবং অভিভাবক পোর্টাল রয়েছে।',
                'description_ar' => 'SchoolZone هو نظام PHP متكامل للمؤسسات التعليمية.',
                'features' => [
                    'Student, Teacher, Admin, Parent multidimensional panels',
                    'Online exam structure with auto grading',
                    'Accounts & Dynamic Expense tracker built',
                    'Dynamic SMS notifications to mobile numbers',
                    'Built with high security against SQL injection & CSRF',
                ],
                'features_bn' => [
                    'শিক্ষার্থী, শিক্ষক, অ্যাডমিন ও অভিভাবক আলাদা প্যানেল',
                    'অনলাইন পরীক্ষার সিস্টেম এবং অটো গ্রেডিং',
                    'একাউন্টস এবং দৈনিক খরচের হিসাব রাখার সফটওয়্যার',
                    'মোবাইলে ডাইনামিক অটো এসএমএস অ্যালার্ট সুবিধা',
                ],
                'features_ar' => [
                    'لوحات تحكم متعددة للطلاب والمعلمين والآباء والمسؤولين',
                    'نظام اختبارات متكامل ونظام تصحيح تلقائي',
                ],
                'image' => 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80',
                'demo_url' => 'https://demo.webzonebd.com/schoolzone',
                'download_url' => 'https://webzonebd.com/downloads/schoolzone-v1.zip',
                'tags' => ['PHP Script', 'School Management', 'Education System', 'Portal'],
                'views' => 1120,
                'badge' => 'Hot Deal',
                'is_featured' => true,
                'is_trending' => true,
            ],
        ];

        foreach ($products as $product) {
            Product::updateOrCreate(['code' => $product['code']], $product);
        }
    }
}
