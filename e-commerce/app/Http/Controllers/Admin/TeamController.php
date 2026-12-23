<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Role;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class TeamController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): Response
    {
        $teamMembers = User::query()
            ->select(['id', 'role_id', 'name', 'email', 'status', 'last_seen_at', 'created_at'])
            ->whereNotNull('role_id')
            ->with('role:id,name')
            ->orderBy('name')
            ->get()
            ->map(fn (User $user) => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->role?->name,
                'status' => ucfirst($user->status),
                'lastSeen' => $user->last_seen_at?->diffForHumans() ?? 'Never signed in',
                'joined' => $user->created_at?->format('M Y') ?? '—',
            ]);

        return Inertia::render('admin/AdminTeam', [
            'teamMembers' => $teamMembers,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        // Only team members can be edited here, not customers.
        $user = User::whereNotNull('role_id')->findOrFail($id);

        $validate = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', Rule::unique('users', 'email')->ignore($user->id)],
            'role' => ['required', 'string', 'exists:roles,slug'],
        ]);

        $user->fill([
            'name' => $validate['name'],
            'email' => $validate['email'],
        ]);
        $user->role_id = Role::where('slug', $validate['role'])->value('id');
        $user->save();

        return redirect()
            ->route('admin.team.index')
            ->with('success', 'Team member updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
