@props(['name'])
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" {{ $attributes->class('ui-icon') }}>@foreach (\BWH\Ui\Icons::paths($name) as $path)<path d="{{ $path }}"></path>@endforeach</svg>
