@props(['label', 'sections', 'countLabel' => null, 'before' => null])
{{--
    sections: list of ['label' => ?string, 'items' => list of
    ['label', 'href', 'id'?, 'icon'?, 'active'?, 'count'?]], as BWH\Ui\Navigation documents.
--}}
<nav aria-label="{{ $label }}" {{ $attributes->class('ui-nav') }}>
  {{ $before }}
  @foreach ($sections as $section)
    @continue($section['items'] === [])
    <div>
      @if (filled($section['label'] ?? null))
        <p class="ui-nav-heading">{{ $section['label'] }}</p>
      @endif
      <ul role="list"@if (filled($section['label'] ?? null)) aria-label="{{ $section['label'] }}"@endif class="ui-nav-list">
        @foreach ($section['items'] as $item)
          <li>
            <a href="{{ $item['href'] }}"@isset($item['id']) data-nav="{{ $item['id'] }}"@endisset{!! ($item['active'] ?? false) ? ' aria-current="page"' : '' !!} class="ui-nav-link">
              @isset($item['icon'])
                <x-ui::icon :name="$item['icon']" />
              @endisset
              <span class="ui-nav-label">{{ $item['label'] }}</span>
              <x-ui::count :value="$item['count'] ?? null" :label="$countLabel" />
            </a>
          </li>
        @endforeach
      </ul>
    </div>
  @endforeach
</nav>
