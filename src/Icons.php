<?php

namespace BWH\Ui;

use InvalidArgumentException;

/** The outlines in resources/icons.json, which the React components draw too. */
final class Icons
{
    /** @var array<string, list<string>>|null */
    private static ?array $icons = null;

    /** Outlines that point along the text, so they are mirrored where it runs from right to left. */
    public const DIRECTIONAL = ['arrow-left', 'chevron-right', 'log-out'];

    /** @return list<string> */
    public static function names(): array
    {
        return array_keys(self::all());
    }

    /** @return list<string> */
    public static function paths(string $name): array
    {
        return self::all()[$name] ?? throw new InvalidArgumentException("There is no \"{$name}\" icon in bherila/ui.");
    }

    /** @return array<string, list<string>> */
    private static function all(): array
    {
        return self::$icons ??= json_decode((string) file_get_contents(__DIR__.'/../resources/icons.json'), true, flags: JSON_THROW_ON_ERROR);
    }
}
