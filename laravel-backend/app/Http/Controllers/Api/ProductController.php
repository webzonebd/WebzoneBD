<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class ProductController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Product::query()->where('is_active', true);

        if ($category = $request->string('category')->trim()->value()) {
            $query->where('category', $category);
        }

        if ($search = $request->string('search')->trim()->value()) {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('name_bn', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%");
            });
        }

        if ($request->boolean('featured')) {
            $query->where('is_featured', true);
        }

        $perPage = min(max((int) $request->integer('per_page', 12), 1), 50);

        return response()->json(
            $query->latest()->paginate($perPage)
        );
    }

    public function show(string $slugOrId): JsonResponse
    {
        $product = Product::query()
            ->where('is_active', true)
            ->where(function ($q) use ($slugOrId) {
                $q->where('slug', $slugOrId)
                    ->orWhere('code', $slugOrId);
                if (ctype_digit($slugOrId)) {
                    $q->orWhere('id', (int) $slugOrId);
                }
            })
            ->with(['reviews' => fn ($q) => $q->where('is_approved', true)->latest()])
            ->firstOrFail();

        $product->increment('views');

        return response()->json(['data' => $product]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'code' => ['nullable', 'string', 'max:64', 'unique:products,code'],
            'name' => ['required', 'string', 'max:191'],
            'name_bn' => ['nullable', 'string', 'max:191'],
            'name_ar' => ['nullable', 'string', 'max:191'],
            'category' => ['required', 'string', 'max:64'],
            'sub_category' => ['nullable', 'string', 'max:64'],
            'price' => ['required', 'numeric', 'min:0'],
            'discount_price' => ['nullable', 'numeric', 'min:0'],
            'description' => ['required', 'string'],
            'description_bn' => ['nullable', 'string'],
            'description_ar' => ['nullable', 'string'],
            'features' => ['nullable', 'array'],
            'features_bn' => ['nullable', 'array'],
            'features_ar' => ['nullable', 'array'],
            'image' => ['nullable', 'url:http,https', 'max:255'],
            'demo_url' => ['nullable', 'url:http,https', 'max:255'],
            'download_url' => ['nullable', 'url:http,https', 'max:255'],
            'tags' => ['nullable', 'array'],
            'badge' => ['nullable', 'string', 'max:64'],
            'is_featured' => ['sometimes', 'boolean'],
            'is_trending' => ['sometimes', 'boolean'],
            'is_best_seller' => ['sometimes', 'boolean'],
            'license_type' => ['sometimes', 'in:regular,extended'],
        ]);

        $validated['slug'] = Str::slug($validated['name']).'-'.Str::lower(Str::random(5));

        $product = Product::create($validated);

        return response()->json(['data' => $product], 201);
    }

    public function update(Request $request, Product $product): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['sometimes', 'string', 'max:191'],
            'name_bn' => ['nullable', 'string', 'max:191'],
            'name_ar' => ['nullable', 'string', 'max:191'],
            'category' => ['sometimes', 'string', 'max:64'],
            'sub_category' => ['nullable', 'string', 'max:64'],
            'price' => ['sometimes', 'numeric', 'min:0'],
            'discount_price' => ['nullable', 'numeric', 'min:0'],
            'description' => ['sometimes', 'string'],
            'description_bn' => ['nullable', 'string'],
            'description_ar' => ['nullable', 'string'],
            'features' => ['nullable', 'array'],
            'features_bn' => ['nullable', 'array'],
            'features_ar' => ['nullable', 'array'],
            'image' => ['nullable', 'url:http,https', 'max:255'],
            'demo_url' => ['nullable', 'url:http,https', 'max:255'],
            'download_url' => ['nullable', 'url:http,https', 'max:255'],
            'tags' => ['nullable', 'array'],
            'badge' => ['nullable', 'string', 'max:64'],
            'is_featured' => ['sometimes', 'boolean'],
            'is_trending' => ['sometimes', 'boolean'],
            'is_best_seller' => ['sometimes', 'boolean'],
            'is_active' => ['sometimes', 'boolean'],
            'license_type' => ['sometimes', 'in:regular,extended'],
        ]);

        $product->update($validated);

        return response()->json(['data' => $product->fresh()]);
    }

    public function destroy(Product $product): JsonResponse
    {
        $product->delete();

        return response()->json(['message' => 'Product deleted successfully.']);
    }
}
