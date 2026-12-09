<?php

namespace Database\Seeders;

use App\Models\Profile;
use App\Models\Service;
use App\Models\SkillCategory;
use App\Models\SocialLink;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use RuntimeException;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $adminEmail = env('ADMIN_EMAIL');
        $adminPassword = env('ADMIN_PASSWORD');

        if (app()->environment('production') && (! $adminEmail || ! $adminPassword)) {
            throw new RuntimeException('Set ADMIN_EMAIL and ADMIN_PASSWORD before seeding in production.');
        }

        $adminEmail = $adminEmail ?: 'admin@zabiazami.local';
        $adminPassword = $adminPassword ?: 'ChangeMe123!';

        $user = User::updateOrCreate(
            ['email' => $adminEmail],
            [
                'name' => 'Zabi Azami',
                'password' => Hash::make($adminPassword),
                'is_admin' => true,
            ]
        );

        $profile = Profile::updateOrCreate(
            ['user_id' => $user->id],
            [
                'first_name' => 'Zabi',
                'last_name' => 'Azami',
                'full_name' => 'Zabi Azami',
                'title' => 'Full-Stack Developer | Web & App Developer',
                'tagline' => 'Building Ideas Into Digital Reality.',
                'intro' => "I'm passionate about creating modern websites, applications, and intelligent digital solutions.",
                'bio' => "I'm a Full-Stack Developer passionate about building modern websites, web applications, mobile applications, and AI-powered digital solutions. I enjoy transforming creative ideas into functional, scalable, and user-friendly digital products.",
                'about_approach' => 'I focus on clean architecture, thoughtful user experience, and reliable development practices to turn ideas into real digital products.',
                'email_public' => null,
                'location' => null,
            ]
        );

        $socials = [
            ['platform' => 'GitHub', 'url' => 'https://github.com/', 'icon' => 'github'],
            ['platform' => 'LinkedIn', 'url' => 'https://www.linkedin.com/', 'icon' => 'linkedin'],
        ];
        foreach ($socials as $i => $social) {
            SocialLink::updateOrCreate(
                ['profile_id' => $profile->id, 'platform' => $social['platform']],
                ['url' => $social['url'], 'icon' => $social['icon'], 'sort_order' => $i, 'is_visible' => true]
            );
        }

        $categories = [
            'Frontend' => ['HTML', 'CSS', 'JavaScript', 'Vue.js', 'Tailwind CSS'],
            'Backend' => ['PHP', 'Laravel', 'REST APIs'],
            'Database' => ['MySQL'],
            'Tools' => ['Git', 'GitHub', 'VS Code'],
            'Other Interests' => ['AI Integration', 'Mobile App Development'],
        ];

        foreach (array_values(array_keys($categories)) as $index => $name) {
            $category = SkillCategory::updateOrCreate(
                ['slug' => Str::slug($name)],
                ['name' => $name, 'sort_order' => $index, 'is_visible' => true]
            );

            foreach ($categories[$name] as $skillIndex => $skillName) {
                $category->skills()->updateOrCreate(
                    ['name' => $skillName],
                    ['sort_order' => $skillIndex, 'is_visible' => true]
                );
            }
        }

        $services = [
            ['title' => 'Website Development', 'description' => 'Modern, responsive websites built with clean code, strong performance, and a polished user experience.', 'icon' => 'globe'],
            ['title' => 'Web Application Development', 'description' => 'Scalable web applications tailored to real business needs, from interface to backend logic.', 'icon' => 'app-window'],
            ['title' => 'Mobile Application Development', 'description' => 'Mobile-friendly digital products designed to deliver smooth and practical user experiences.', 'icon' => 'smartphone'],
            ['title' => 'Backend Development', 'description' => 'Secure and maintainable server-side systems that power reliable digital products.', 'icon' => 'server'],
            ['title' => 'API Development', 'description' => 'Well-structured REST APIs that connect applications, services, and data efficiently.', 'icon' => 'cable'],
            ['title' => 'AI Integration', 'description' => 'Practical AI-powered features integrated into products to enhance functionality and user value.', 'icon' => 'bot'],
            ['title' => 'Database Design', 'description' => 'Organized relational database structures built for clarity, integrity, and long-term growth.', 'icon' => 'database'],
        ];

        foreach ($services as $index => $service) {
            Service::updateOrCreate(
                ['slug' => Str::slug($service['title'])],
                [
                    'title' => $service['title'],
                    'description' => $service['description'],
                    'icon' => $service['icon'],
                    'sort_order' => $index,
                    'is_visible' => true,
                ]
            );
        }
    }
}
