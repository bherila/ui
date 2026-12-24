@props(['label' => null])
{{-- A list of links. `role` keeps it a list in Safari, which drops one without markers. The label names it, where no heading above it does. --}}
<ul role="list"@if (filled($label)) aria-label="{{ $label }}"@endif {{ $attributes->class('ui-rows') }}>{{ $slot }}</ul>
