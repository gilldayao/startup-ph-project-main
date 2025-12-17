<?php

namespace App\Devices\Staff\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

class OwnsResourceMiddleware
{
    /**
     * Handle an incoming request.
     *
     * @param  string  $resourceType  The type of resource to check ownership (e.g., 'user', 'post')
     * @return mixed
     */
    public function handle(Request $request, Closure $next, $resourceType)
    {
        // Get the ID of the resource from the route parameters
        $resourceId = $request->route()->parameter($resourceType);

        // Check if the authenticated user owns the resource
        if ($request->user()->id != $resourceId) {
            abort(403, 'Unauthorized. You do not own this resource.');
        }

        // Proceed to the next middleware or route handler
        return $next($request);
    }
}
