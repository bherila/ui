@props(['href', 'label', 'description' => null, 'icon' => null, 'tone' => 'accent', 'count' => null, 'countLabel' => 'waiting'])
{{-- One link of a <ul class="ui-rows">. --}}
<li>
  <a href="{{ $href }}" {{ $attributes->class('ui-row') }}>
    @if ($icon !== null)
      <x-ui::icon-tile :name="$icon" :tone="$tone" />
    @endif
    <span class="ui-row-text">
      <span class="ui-row-label">{{ $label }}</span>
      @if (filled($description))
        <span class="ui-row-description">{{ $description }}</span>
      @endif
    </span>
    <x-ui::count :value="$count" :label="$countLabel" />
    <x-ui::icon name="chevron-right" />
  </a>
</li>
