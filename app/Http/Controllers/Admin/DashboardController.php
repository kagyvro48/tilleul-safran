<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Collection;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                'products' => Product::count(),
                'categories' => Category::count(),
                'collections' => Collection::count(),
                'orders' => Order::count(),
                'users' => User::where('is_admin', false)->count(),
                'revenue' => Order::where('status', '!=', 'cancelled')->sum('total'),
                'pendingOrders' => Order::where('status', 'pending')->count(),
            ],
            'recentOrders' => Order::with('items')
                ->latest()
                ->take(5)
                ->get()
                ->map(fn ($order) => [
                    'id' => $order->id,
                    'order_number' => $order->order_number,
                    'customer' => $order->first_name . ' ' . $order->last_name,
                    'email' => $order->email,
                    'total' => $order->total,
                    'status' => $order->status,
                    'status_label' => $order->status_label,
                    'created_at' => $order->created_at->format('d/m/Y H:i'),
                ]),
        ]);
    }
}
