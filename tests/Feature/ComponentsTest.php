<?php

namespace BWH\Ui\Tests\Feature;

use BWH\Ui\Accent;
use BWH\Ui\Icons;
use BWH\Ui\Tests\TestCase;
use Illuminate\View\ViewException;

class ComponentsTest extends TestCase
{
    public function test_a_count_shows_nothing_for_zero_or_an_unknown_number(): void
    {
        $this->assertSame('', trim((string) $this->blade('<x-ui::count :value="0" /><x-ui::count :value="null" />')));
        $this->blade('<x-ui::count :value="1234" label="waiting for review" />')->assertSee('1,234')->assertSee('waiting for review');
    }

    public function test_the_navigation_takes_something_before_its_links(): void
    {
        $this->blade('<x-ui::nav label="Provider" :sections="$sections"><x-slot:before><a href="/notes">Back to Notes</a></x-slot:before></x-ui::nav>', [
            'sections' => [['label' => 'You', 'items' => [['label' => 'Your applications', 'href' => '/applications']]]],
        ])->assertSeeInOrder(['Back to Notes', 'Your applications']);
    }

    public function test_values_are_escaped(): void
    {
        $this->blade('<x-ui::shell label="Admin" :sections="$sections" />', [
            'sections' => [['label' => '<b>', 'items' => [['id' => '"x', 'label' => '<i>', 'href' => '/?a="b"', 'active' => true]]]],
        ])->assertDontSee('<b>', false)->assertDontSee('<i>', false)->assertDontSee('"b"', false)->assertDontSee('""x', false);
    }

    public function test_a_page_header_can_stand_without_a_description_or_actions(): void
    {
        $this->blade('<x-ui::page-header title="Users" />')
            ->assertSee('<h1 class="ui-page-title">Users</h1>', false)
            ->assertDontSee('ui-page-description')
            ->assertDontSee('ui-page-actions');
    }

    public function test_an_unknown_icon_fails_by_name(): void
    {
        $this->assertContains('inbox', Icons::names());
        $this->expectException(ViewException::class);
        $this->expectExceptionMessage('There is no "nope" icon');
        $this->blade('<x-ui::icon name="nope" />');
    }

    public function test_an_unknown_accent_falls_back_to_the_default(): void
    {
        $this->assertSame(Accent::Forest, Accent::fromOrDefault('forest'));
        $this->assertSame(Accent::Ocean, Accent::fromOrDefault('teal'));
        $this->assertSame(Accent::Ocean, Accent::fromOrDefault(null));
    }
}
