@props(['href' => '#ui-content'])
{{-- The first thing in the body: takes a keyboard past the bars and the sidebar. It shows when it has focus. --}}
<a href="{{ $href }}" {{ $attributes->class('ui-skip-link') }}>{{ $slot->isEmpty() ? \BWH\Ui\Localization::text('skip') : $slot }}</a>
