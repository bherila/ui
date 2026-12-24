@props(['title', 'description' => null, 'actions' => null])
<div {{ $attributes->class('ui-page-header') }}>
  <div class="ui-page-header-text">
    <h1 class="ui-page-title">{{ $title }}</h1>
    @if (filled($description))
      <p class="ui-page-description">{{ $description }}</p>
    @endif
  </div>
  @if ($actions !== null)
    <div class="ui-page-actions">{{ $actions }}</div>
  @endif
</div>
