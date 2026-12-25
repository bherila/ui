@props(['label', 'placeholder' => null])
{{-- The label says what it searches, such as "Search people". It also stands in the empty field, unless the placeholder says more. --}}
<div {{ $attributes->only('class')->class('ui-search') }}>
  <x-ui::icon name="search" />
  <input {{ $attributes->except(['class', 'type']) }} type="search" class="ui-search-input" aria-label="{{ $label }}" placeholder="{{ $placeholder ?? $label }}">
</div>
