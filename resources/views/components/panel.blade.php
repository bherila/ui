@props(['compact' => false])
{{-- An outlined box on the page, such as a list to choose from or the details of the choice. `compact` leaves less room at the edges, for a list. --}}
<div {{ $attributes->class('ui-panel') }}@if ($compact) data-compact=""@endif>{{ $slot }}</div>
