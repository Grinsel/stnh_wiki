# Religious Mania

- **Type:** Event
- **ID:** `preftl.2006`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2006](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2006)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Religious Mania (text key `preftl.2006.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `GFX_evt_hive_mind` ([image](https://www.stnewhorizons.org/pictures/hive_mind.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

The zoonotic disease on \[Target.GetName\] continues to spread. By now, most of the planet's major settlements have been infected. As mortality rates continue to rise, the sheer scale of the disaster has resulted in an explosive proliferation of religious sects and apocalyptic cults.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"society_insights"*
  - **Set Predictive Observation Insight:**
    - +10 VALUE

## Options (2)

1. Understood.
2. Guide them to the true faith.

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
  - Set country flag *"religious_mania"*

### Flags set

`religious_mania`

## Option 2 of 2: Guide them to the true faith.

Button text key: `preftl.2006.a`

### Shows if

The option is only shown if:

- **The owner:**
  - Is Spiritualist

### Effects

- **The owner:**
  - Apply modifier **"Ardent Believers"**
  - Set country flag *"true_prophet"*
- **Target -> The owner:**
  - +15 Add Awareness

### Flags set

`true_prophet`

## Flags set by this event

`religious_mania`, `society_insights`, `true_prophet`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
