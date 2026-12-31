<?php

namespace Database\Seeders;

use App\Models\Service;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class ServiceSeeder extends Seeder
{
    public function run(): void
    {
        $services = [
            [
                'code' => 'srv-web',
                'slug' => Str::slug('Website Core Software Development'),
                'title' => 'Website & Core Software Development',
                'title_bn' => 'ওয়েবসাইট ও কাস্টম সফটওয়্যার ডেভেলপমেন্ট',
                'title_ar' => 'تطوير مواقع الويب والبرمجيات المخصصة',
                'icon_name' => 'Globe',
                'category' => 'development',
                'image' => 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
                'short_description' => 'High-end corporate, agency, e-commerce, and enterprise web applications with solid Laravel & React structures.',
                'short_description_bn' => 'লারাভেল, রিয়্যাক্ট এবং নোড জেএস এর মাধ্যমে প্রিমিয়াম ই-কমার্স ও কর্পোরেট ওয়েবসাইট ডেভেলপমেন্ট।',
                'short_description_ar' => 'مواقع ومنصات متكاملة لشركات ومتاجر إلكترونية وتطبيقات مخصصة.',
                'full_description' => 'From dynamic custom script design to complex multi-vendor digital stores, we build web properties optimized for security, speed, and long-term scale.',
                'starting_price' => 199.00,
                'features' => [
                    'Custom tailored design patterns',
                    '100% security best practices',
                    'Optimized mobile performance scoring',
                    'Free 1 Year hosting & backup options',
                ],
                'features_bn' => [
                    'ক্লায়েন্ট পছন্দের কাস্টম ডিজাইন প্যাটার্ন',
                    '১০০% সিকিউরড কোডিং এবং প্রোটেকশন',
                    'মোবাইল ডিভাইসে ফাস্ট পেজ স্পিড লোড',
                ],
                'sort_order' => 1,
                'is_featured' => true,
            ],
            [
                'code' => 'srv-seo',
                'slug' => Str::slug('Premium Search Engine Optimization SEO'),
                'title' => 'Premium Search Engine Optimization (SEO)',
                'title_bn' => 'প্রিমিয়াম সার্চ ইঞ্জিন অপটিমাইজেশন (এসইও)',
                'title_ar' => 'تحسين محركات البحث الاحترافي (SEO)',
                'icon_name' => 'TrendingUp',
                'category' => 'marketing',
                'image' => 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
                'short_description' => 'Comprehensive technical audits, keyword strategy, on-page optimization, and high-authority link building.',
                'short_description_bn' => 'গুগলে প্রথম পেজে র‍্যাংক করতে টেকনিক্যাল এসইও, কিওয়ার্ড রিসার্চ এবং অন-পেজ অপটিমাইজেশন।',
                'short_description_ar' => 'تدقيق فني شامل، استراتيجية كلمات مفتاحية، وتحسين داخلي وخارجي.',
                'full_description' => 'Grow organic traffic sustainably with data-driven SEO campaigns, Core Web Vitals optimization, and structured schema implementation.',
                'starting_price' => 99.00,
                'features' => [
                    'Full technical SEO audit',
                    'Competitor & keyword research',
                    'On-page & Schema markup setup',
                    'Monthly ranking & traffic reports',
                ],
                'features_bn' => [
                    'সম্পূর্ণ টেকনিক্যাল এসইও অডিট',
                    'কিওয়ার্ড রিসার্চ ও কম্পিটিটর অ্যানালাইসিস',
                    'মাসিক র‍্যাংকিং ও ট্রাফিক রিপোর্ট',
                ],
                'sort_order' => 2,
                'is_featured' => true,
            ],
            [
                'code' => 'srv-hosting',
                'slug' => Str::slug('Domain Cloud SSD Hosting Setup'),
                'title' => 'Domain & Cloud SSD Hosting Setup',
                'title_bn' => 'ডোমেইন ও ক্লাউড এসএসডি হোস্টিং সেটআপ',
                'title_ar' => 'تسجيل النطاقات وإعداد استضافة SSD السحابية',
                'icon_name' => 'Server',
                'category' => 'hosting',
                'image' => 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80',
                'short_description' => 'Fast BDIX and global NVMe SSD cloud hosting with SSL certificates, automated backups, and 99.9% uptime.',
                'short_description_bn' => 'সুপার ফাস্ট BDIX এবং গ্লোবাল NVMe SSD ক্লাউড হোস্টিং, ফ্রি SSL এবং অটো ব্যাকআপ।',
                'short_description_ar' => 'استضافة سحابية NVMe SSD سريعة مع شهادات SSL ونسخ احتياطي تلقائي.',
                'full_description' => 'Enterprise hosting infrastructure setup, server migration, DNS configuration, and Cloudflare security tuning.',
                'starting_price' => 29.00,
                'features' => [
                    'NVMe SSD high-speed storage',
                    'Free Let’s Encrypt SSL & Cloudflare DNS',
                    'Automated daily backups',
                    'Zero-downtime website migration',
                ],
                'features_bn' => [
                    'NVMe SSD হাই-স্পিড স্টোরেজ',
                    'ফ্রি SSL এবং ক্লাউডফ্লেয়ার DNS',
                    'প্রতিদিনের অটো ব্যাকআপ সুবিধা',
                ],
                'sort_order' => 3,
                'is_featured' => true,
            ],
        ];

        foreach ($services as $service) {
            Service::updateOrCreate(['code' => $service['code']], $service);
        }
    }
}
