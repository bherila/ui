@props(['value', 'label' => null])
{{-- Nothing is shown for 0, or when the number is not known. The label is a string, or a Closure that takes the number. --}}
@if ($value)
<span {{ $attributes->class('ui-count') }}>{{ \BWH\Ui\Localization::number($value) }}<span class="ui-sr-only"> {{ \BWH\Ui\Localization::countLabel($label, $value) }}</span></span>
@endif
