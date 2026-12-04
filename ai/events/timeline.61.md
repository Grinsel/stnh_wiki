# timeline.61

- **Type:** Event
- **ID:** `timeline.61`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.61](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.61)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `timeline` (faction: generic, category: misc, 64 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `timeline_events.txt`

## Trigger Conditions

The event can only fire if:

- **Count System Within Border:**
  - Count: at least 2
  - **Where:**
    - **Any System Planet:**
      - Planet class is **Habitat**
- Has origin **Void Dwellers**
- Country type is **Fail text**
- **Not:** Country flag *"void_dwellers_built_second_habitat"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"void_dwellers_built_second_habitat"*
- Remember this as target *"this_country"*
- **Add Timeline Event:**
  - Type: Timeline Origin Specific
  - Override Id: Timeline Void Dwellers Built Second Habitat
  - Override Tooltip: Constructed a Habitat Origin Event From the void, we have built anew. The construction of our first additional habitat marks the expansion of our celestial domain, ensuring that our people will never know the burden of planetside existence.
  - **Override Types:**
  - **Override Text:**
    - text:TIMELINE_EVENT_VOID_DWELLERS
  - **Override Texture:**
    - background:GFX_origin_void_dwellers
  - **Targets:**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_megastructure_built`

## Flags set by this event

`void_dwellers_built_second_habitat`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
