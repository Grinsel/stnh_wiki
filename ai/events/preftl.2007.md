# Rise of the Warlords

- **Type:** Event
- **ID:** `preftl.2007`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2007](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2007)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Rise of the Warlords (text key `preftl.2007.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `GFX_evt_open_revolt` ([image](https://www.stnewhorizons.org/pictures/open_revolt.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

The zoonotic disease on \[Target.GetName\] continues to spread. By now, most of the planet's major settlements have been infected. As mortality rates continue to rise, the sheer scale of the disaster is unprecedented. Perhaps unsurprisingly, numerous warlords have arisen to fill the power vacuum.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"society_insights"*
  - **Set Predictive Observation Insight:**
    - +10 VALUE

## Options (2)

1. Understood.
2. Bolster the strongest.

## Option 1 of 2: Understood.

Button text key: `UNDERSTOOD`

### Effects

- **The owner:**
  - **Add Observation Insight Effect:**
    - +10 VALUE
    - OUTPOST: Root.Target.Observation Outpost
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 12`
    - `min = 250`
    - `max = 100000`
  - Set country flag *"rise_of_warlords"*

### Flags set

`rise_of_warlords`

## Option 2 of 2: Bolster the strongest.

Button text key: `preftl.2007.a`

### Shows if

The option is only shown if:

- **The owner:**
  - Is Militarist OR Has valid civic: **Warbots** OR Has valid civic: **Strength of Legions**

### Effects

- **The owner:**
  - Apply modifier **"Ardent Believers"**
  - Set country flag *"brilliant_banner"*
- **Target -> The owner:**
  - +15 Add Awareness

### Flags set

`brilliant_banner`

## Flags set by this event

`brilliant_banner`, `rise_of_warlords`, `society_insights`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
