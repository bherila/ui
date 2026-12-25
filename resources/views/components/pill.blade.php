@props(['tone' => 'neutral'])
{{-- A short state, such as "Active". The words say it: the color alone tells nobody. --}}
<span {{ $attributes->class('ui-pill') }} data-tone="{{ $tone }}">{{ $slot }}</span>
