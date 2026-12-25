@props(['href' => null, 'selected' => false])
{{-- One choice of <x-ui::pick-list>: a link with `href`, otherwise a button. --}}
<li>
  @if ($href !== null)
    <a href="{{ $href }}"@if ($selected) aria-current="true"@endif {{ $attributes->class('ui-pick ui-pick-row') }}>{{ $slot }}</a>
  @else
    <button type="button"@if ($selected) aria-current="true"@endif {{ $attributes->except('type')->class('ui-pick ui-pick-row') }}>{{ $slot }}</button>
  @endif
</li>
