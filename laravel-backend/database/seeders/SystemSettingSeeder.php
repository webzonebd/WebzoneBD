<?php

namespace Database\Seeders;

use App\Models\SystemSetting;
use Illuminate\Database\Seeder;

class SystemSettingSeeder extends Seeder
{
    public function run(): void
    {
        $settings = [
            ['key' => 'site_name', 'value' => 'WebzoneBD IT Solution', 'group' => 'general'],
            ['key' => 'site_title', 'value' => 'WebzoneBD IT Solution - Web Development & Digital Marketing Agency', 'group' => 'seo'],
            ['key' => 'meta_desc', 'value' => 'Get premium web themes, Laravel scripts, web hosting, domain registration, and high-performance SEO and Digital Marketing services from WebzoneBD.', 'group' => 'seo'],
            ['key' => 'google_analytics_id', 'value' => 'G-WEBZONEBD2026', 'group' => 'analytics'],
            ['key' => 'whatsapp_number', 'value' => '+966570511931', 'group' => 'contact'],
            ['key' => 'bangladesh_contact', 'value' => '+8801864000005', 'group' => 'contact'],
            ['key' => 'support_email', 'value' => 'info@webzonebd.com', 'group' => 'contact'],
            ['key' => 'auto_approve_tickets', 'value' => 'true', 'group' => 'support'],
            ['key' => 'theme_primary_color', 'value' => '#2563EB', 'group' => 'theme'],
            ['key' => 'theme_secondary_color', 'value' => '#06B6D4', 'group' => 'theme'],
        ];

        foreach ($settings as $setting) {
            SystemSetting::updateOrCreate(
                ['key' => $setting['key']],
                ['value' => $setting['value'], 'group' => $setting['group']]
            );
        }
    }
}
