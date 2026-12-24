<?php

namespace BWH\Ui;

use Closure;
use Illuminate\Support\Facades\App;
use Illuminate\Support\Facades\Lang;
use NumberFormatter;

/**
 * The components' own words, and numbers, in the application's locale. An application replaces a
 * word in lang/vendor/ui/{locale}/ui.php. react/locale.tsx does the same for the React components.
 */
final class Localization
{
    /** The languages of resources/lang and their own names, for a menu. LANGUAGES in React is the same list. */
    public const LANGUAGES = [
        'en' => 'English',
        'es' => 'Español',
        'fr' => 'Français',
        'zh_Hans' => '简体中文',
        'zh_Hant' => '繁體中文',
    ];

    /**
     * The one of an application's own languages to use for a locale, or null when none fits: the
     * locale itself, then a shorter form of it, such as fr for fr_CA. Chinese goes by script, so
     * zh_TW and zh_HK find zh_Hant, and zh and zh_SG find zh_Hans. matchLocale() in React has the
     * same rules.
     *
     * @param  list<string>  $available
     */
    public static function match(string $locale, array $available): ?string
    {
        $tag = static fn (string $name): string => strtolower(str_replace('_', '-', $name));
        $wanted = $tag($locale);
        $parts = explode('-', $wanted);
        if ($parts[0] !== 'zh') {
            $candidates = array_map(static fn (int $length): string => implode('-', array_slice($parts, 0, $length)), range(count($parts), 1));
        } elseif (in_array('hant', $parts, true) || (! in_array('hans', $parts, true) && array_intersect(['tw', 'hk', 'mo'], $parts) !== [])) {
            $candidates = [$wanted, 'zh-hant', 'zh-tw', 'zh'];
        } else {
            $candidates = [$wanted, 'zh-hans', 'zh-cn', 'zh'];
        }

        $tags = array_map($tag, $available);
        foreach ($candidates as $candidate) {
            $found = array_search($candidate, $tags, true);
            if ($found !== false) {
                return $available[$found];
            }
        }

        return null;
    }

    /** One of the components' own words: the application's for exactly this locale, or else ours for the closest one. */
    public static function text(string $key): string
    {
        $key = "ui::ui.{$key}";
        $locale = App::getLocale();

        return Lang::get($key, [], Lang::hasForLocale($key, $locale) ? $locale : self::match($locale, array_keys(self::LANGUAGES)) ?? 'en');
    }

    /** Without the intl extension, every number is written as in English. */
    public static function number(int $value): string
    {
        $formatted = extension_loaded('intl')
            ? (new NumberFormatter(App::getLocale(), NumberFormatter::DECIMAL))->format($value)
            : false;

        return $formatted === false ? number_format($value) : $formatted;
    }

    /**
     * What is read out after a count.
     *
     * @param  string|(Closure(int): string)|null  $label
     */
    public static function countLabel(string|Closure|null $label, int $value): string
    {
        return value($label, $value) ?? self::text('waiting');
    }
}
