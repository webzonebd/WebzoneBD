<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Service;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class ServiceController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Service::query()->where('is_active', true);

        if ($category = $request->string('category')->trim()->value()) {
            $query->where('category', $category);
        }

        return response()->json([
            'data' => $query->orderBy('sort_order')->latest()->get(),
        ]);
    }

    public function show(string $slugOrId): JsonResponse
    {
        $service = Service::query()
            ->where('is_active', true)
            ->where(function ($q) use ($slugOrId) {
                $q->where('slug', $slugOrId)
                    ->orWhere('code', $slugOrId);
                if (ctype_digit($slugOrId)) {
                    $q->orWhere('id', (int) $slugOrId);
                }
            })
            ->firstOrFail();

        return response()->json(['data' => $service]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'code' => ['nullable', 'string', 'max:64', 'unique:services,code'],
            'title' => ['required', 'string', 'max:191'],
            'title_bn' => ['nullable', 'string', 'max:191'],
            'title_ar' => ['nullable', 'string', 'max:191'],
            'icon_name' => ['nullable', 'string', 'max:64'],
            'image' => ['nullable', 'url:http,https', 'max:255'],
            'category' => ['nullable', 'string', 'max:64'],
            'short_description' => ['required', 'string'],
            'short_description_bn' => ['nullable', 'string'],
            'short_description_ar' => ['nullable', 'string'],
            'full_description' => ['nullable', 'string'],
            'full_description_bn' => ['nullable', 'string'],
            'full_description_ar' => ['nullable', 'string'],
            'starting_price' => ['required', 'numeric', 'min:0'],
            'features' => ['nullable', 'array'],
            'features_bn' => ['nullable', 'array'],
            'features_ar' => ['nullable', 'array'],
            'sort_order' => ['sometimes', 'integer', 'min:0'],
            'is_featured' => ['sometimes', 'boolean'],
        ]);

        $validated['slug'] = Str::slug($validated['title']).'-'.Str::lower(Str::random(5));

        $service = Service::create($validated);

        return response()->json(['data' => $service], 201);
    }

    public function update(Request $request, Service $service): JsonResponse
    {
        $validated = $request->validate([
            'title' => ['sometimes', 'string', 'max:191'],
            'title_bn' => ['nullable', 'string', 'max:191'],
            'title_ar' => ['nullable', 'string', 'max:191'],
            'icon_name' => ['nullable', 'string', 'max:64'],
            'image' => ['nullable', 'url:http,https', 'max:255'],
            'category' => ['nullable', 'string', 'max:64'],
            'short_description' => ['sometimes', 'string'],
            'short_description_bn' => ['nullable', 'string'],
            'short_description_ar' => ['nullable', 'string'],
            'full_description' => ['nullable', 'string'],
            'full_description_bn' => ['nullable', 'string'],
            'full_description_ar' => ['nullable', 'string'],
            'starting_price' => ['sometimes', 'numeric', 'min:0'],
            'features' => ['nullable', 'array'],
            'features_bn' => ['nullable', 'array'],
            'features_ar' => ['nullable', 'array'],
            'sort_order' => ['sometimes', 'integer', 'min:0'],
            'is_featured' => ['sometimes', 'boolean'],
            'is_active' => ['sometimes', 'boolean'],
        ]);

        $service->update($validated);

        return response()->json(['data' => $service->fresh()]);
    }

    public function destroy(Service $service): JsonResponse
    {
        $service->delete();

        return response()->json(['message' => 'Service deleted successfully.']);
    }
}
