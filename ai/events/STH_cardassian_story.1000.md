# Hebitian Restoration

- **Type:** Event
- **ID:** `STH_cardassian_story.1000`
- **Listed in:** [Events > STH_cardassian_story](https://www.stnewhorizons.org/ai/events/groups/sth-cardassian-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_story&selectedEvent=STH_cardassian_story.1000](https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_story&selectedEvent=STH_cardassian_story.1000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_cardassian_story` (faction: cardassian, category: story, 21 events)
- **Title:** Hebitian Restoration (text key `STH_cardassian_story.1000.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_hebitianRestoration` ([image](https://www.stnewhorizons.org/pictures/hebitianRestoration.webp))
- **Source file:** `STH_cardassian_story_events.txt`

## Description

The acceptance of the Oralian religion on \[Root.Capital.GetName\] coupled with loosening cultural restrictions has led to a revival of 'Hebitianism'. This movement seeks to restore Cardassian culture to its Hebitian origins, from the time before the modern Cardassian state was formed.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"cardassian_country"*

## Options (3)

1. Restore the Hebitian Union.
2. Embrace our Hebitian heritage.
3. Accept our Hebitian origins.

## Option 1 of 3: Restore the Hebitian Union.

Button text key: `STH_cardassian_story.1000.a`

**Tooltip:** *The Hebitian Union will be restored, its spiritual and environmental ideals replacing those of the former \[Root.GetName\].* (key `STH_cardassian_story.1000.a.tooltip`)

### Shows if

The option is only shown if:

- Country flag *"cardassian_union"* is set
- **None of the following:**
  - **For any country where:**
    - Country flag *"hebitian_union"* is set

### Effects

- ***Behind the scenes:***
  - Become Hebitian Union: **yes**
  - **For every country:**
    - **Where:**
      - Species class is **Humanoid**
      - **None of these:**
        - Is the same as The root scope
        - Country flag *"hebitian_country"* is set
    - Trigger event [STH_cardassian_story.1001](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.1001.md) after 1 days
  - **For every country:**
    - **Where:**
      - **None of these:**
        - Species class is **Humanoid**
        - Is the same as The root scope
      - Has Established Contact: Root
    - Trigger event [STH_cardassian_story.1002](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.1002.md) after 7 days (random delay up to 3 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`
- Factor 1 if
  - Country flag *"cardassian_union"* is set
  - **None of the following:**
    - **For any country where:**
      - Country flag *"hebitian_union"* is set

### Triggers events

- [Hebitian Restoration](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.1001.md) (`STH_cardassian_story.1001`)
- [Hebitian Restoration](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.1002.md) (`STH_cardassian_story.1002`)

## Option 2 of 3: Embrace our Hebitian heritage.

Button text key: `STH_cardassian_story.1000.b`

**Tooltip:** *The \[Root.GetName\] will be embrace it's Hebitian heritage and remodel itself along those spiritual and environmental ideals.* (key `STH_cardassian_story.1000.b.tooltip`)

### Shows if

The option is only shown if:

- **Not:** Country flag *"cardassian_union"* is set

### Effects

- ***Behind the scenes:***
  - Become Hebitian Country: **yes**
  - **For every country:**
    - **Where:**
      - Species class is **Humanoid**
      - **None of these:**
        - Is the same as The root scope
        - Country flag *"hebitian_country"* is set
    - Trigger event [STH_cardassian_story.1001](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.1001.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`
- Factor 1 if
  - **Not:** Country flag *"cardassian_union"* is set

### Triggers events

- [Hebitian Restoration](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.1001.md) (`STH_cardassian_story.1001`)

## Option 3 of 3: Accept our Hebitian origins.

Button text key: `STH_cardassian_story.1000.c`

### Effects

- ***Behind the scenes:***

## Triggers (2)

Events this event fires:

- [Hebitian Restoration](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.1001.md) (`STH_cardassian_story.1001`) - from option 1, option 2
- [Hebitian Restoration](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.1002.md) (`STH_cardassian_story.1002`) - from option 1

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Hebitian Restoration](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.1000.md) (`STH_cardassian_story.1000`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Hebitian Restoration](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.1000.md) (`STH_cardassian_story.1000`) <- **this event**
- depth 1: [Hebitian Restoration](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.1001.md) (`STH_cardassian_story.1001`)
- depth 1: [Hebitian Restoration](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.1002.md) (`STH_cardassian_story.1002`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
