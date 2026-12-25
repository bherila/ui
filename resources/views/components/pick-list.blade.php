@props(['label' => null])
{{-- A list to choose one thing from. `role` keeps it a list in Safari, which drops one without markers. The label names it, where no heading above it does. --}}
<ul role="list"@if (filled($label)) aria-label="{{ $label }}"@endif {{ $attributes->class('ui-pick-list') }}>{{ $slot }}</ul>
