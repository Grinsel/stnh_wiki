# Return to Xindus

- **Type:** Event
- **ID:** `STH_xindi_story.1`
- **Listed in:** [Events > STH_xindi_story](https://www.stnewhorizons.org/ai/events/groups/sth-xindi-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_xindi_story&selectedEvent=STH_xindi_story.1](https://www.stnewhorizons.org/events.html?namespace=STH_xindi_story&selectedEvent=STH_xindi_story.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_xindi_story` (faction: xindi, category: story, 15 events)
- **Title:** Return to Xindus (text key `STH_xindi_story.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_xindusRemains` ([image](https://www.stnewhorizons.org/pictures/xindusRemains.webp))
- **Source file:** `STH_xindi_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Following the success of past surveys of the ruins of Xindus, another expedition has been proposed.

Few expect to find anything of significance, but even the smallest artefact would afford a new link to the Xindi's collective past.

**Condition** (this text is used if):

- Set variable *"xindus_expeditions"* = \[object Object\]

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
check_variable = {
    which = xindus_expeditions
    value > 0
}
```

## Description variant 2 of 2

After the initial survey of the ruins of Xindus, a more extensive expedition has been proposed.

Few expect to find anything of significance, but even the smallest artefact would afford a new link to the Xindi's collective past.

## Trigger Conditions

The event can only fire if:

- Country flag *"xindi_council"* is set
- Are Story Events Allowed: **yes**
- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: at least 25
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: at least 5
- Is at peace
- **Not:** Country flag *"xindus_expedition"* is set
- **Any Planet Within Border:**
  - Has Carrier Flag: Xindus Fragment
- Set variable *"xindus_expeditions"* = \[object Object\]

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
check_variable = {
    which = xindus_expeditions
    value < 11
}
```

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Planet Within Border:**
  - **Where:**
    - Has Carrier Flag: Xindus Fragment
  - Remember this as target *"xindus_fragment"*

## Options (2)

1. Dispatch the expedition.
2. The past is the past.

## Option 1 of 2: Dispatch the expedition.

Button text key: `STH_xindi_story.1.a`

### Requires

The option can only be picked if:

- Has Energy Credits: Amount: at least 100

### Effects

- Small Fixed Energy Cost: **yes**
- **Enable special project:**
  - Name: Return to Xindus
  - Owner: Root
  - Location: Event Target:Xindus Fragment
- ***Behind the scenes:***
  - Set country flag *"xindus_expedition"* (3600 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Flags set

`xindus_expedition`

## Option 2 of 2: The past is the past.

Button text key: `STH_xindi_story.1.b`

### Effects

- Tiny Fixed Unity Cost: **yes**
- ***Behind the scenes:***
  - Set country flag *"xindus_expedition"* (1800 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

### Flags set

`xindus_expedition`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_pulse_country`

## Flags set by this event

`xindus_expedition`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
