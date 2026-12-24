@props(['value', 'label' => 'waiting'])
{{-- Nothing is shown for 0, or when the number is not known. --}}
@if ($value)
<span {{ $attributes->class('ui-count') }}>{{ number_format($value) }}<span class="ui-sr-only"> {{ $label }}</span></span>
@endif
