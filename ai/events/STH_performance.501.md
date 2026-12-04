# STH_performance.501

- **Type:** Event
- **ID:** `STH_performance.501`
- **Listed in:** [Events > STH_performance](https://www.stnewhorizons.org/ai/events/groups/sth-performance.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_performance&selectedEvent=STH_performance.501](https://www.stnewhorizons.org/events.html?namespace=STH_performance&selectedEvent=STH_performance.501)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_performance` (faction: generic, category: misc, 25 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_performance.txt`

## Trigger Conditions

The event can only fire if:

- Is AI-controlled
- Is a normal country

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_ai_component_resource_cache_ready"*
- **If the following is true:**
  - **No Resource For Component Uncached:**
    - $RESOURCE$ $VALUE|0$: Tallonian Crystal
- **Then do:**
  - Set country flag *"sth_ai_lacks_component_sr_tallonian"*
  - **Otherwise:**
    - Remove country flag *"sth_ai_lacks_component_sr_tallonian"*
- **If the following is true:**
  - **No Resource For Component Uncached:**
    - $RESOURCE$ $VALUE|0$: Kemocite
- **Then do:**
  - Set country flag *"sth_ai_lacks_component_sr_kemocite"*
  - **Otherwise:**
    - Remove country flag *"sth_ai_lacks_component_sr_kemocite"*
- **If the following is true:**
  - **No Resource For Component Uncached:**
    - $RESOURCE$ $VALUE|0$: Minor Artifacts
- **Then do:**
  - Set country flag *"sth_ai_lacks_component_minor_artifacts"*
  - **Otherwise:**
    - Remove country flag *"sth_ai_lacks_component_minor_artifacts"*
- **If the following is true:**
  - **No Resource For Component Uncached:**
    - $RESOURCE$ $VALUE|0$: Dark Matter
- **Then do:**
  - Set country flag *"sth_ai_lacks_component_sr_dark_matter"*
  - **Otherwise:**
    - Remove country flag *"sth_ai_lacks_component_sr_dark_matter"*
- **If the following is true:**
  - **No Resource For Component Uncached:**
    - $RESOURCE$ $VALUE|0$: Trained Officers
- **Then do:**
  - Set country flag *"sth_ai_lacks_component_sr_crew"*
  - **Otherwise:**
    - Remove country flag *"sth_ai_lacks_component_sr_crew"*
- **If the following is true:**
  - **No Resource For Component Uncached:**
    - $RESOURCE$ $VALUE|0$: Time Crystal
- **Then do:**
  - Set country flag *"sth_ai_lacks_component_sr_time_crystal"*
  - **Otherwise:**
    - Remove country flag *"sth_ai_lacks_component_sr_time_crystal"*
- **If the following is true:**
  - **No Resource For Component Uncached:**
    - $RESOURCE$ $VALUE|0$: Topaline
- **Then do:**
  - Set country flag *"sth_ai_lacks_component_sr_topaline"*
  - **Otherwise:**
    - Remove country flag *"sth_ai_lacks_component_sr_topaline"*
- **If the following is true:**
  - **No Resource For Component Uncached:**
    - $RESOURCE$ $VALUE|0$: Nanites
- **Then do:**
  - Set country flag *"sth_ai_lacks_component_nanites"*
  - **Otherwise:**
    - Remove country flag *"sth_ai_lacks_component_nanites"*
- **If the following is true:**
  - **No Resource For Component Uncached:**
    - $RESOURCE$ $VALUE|0$: Living Metal
- **Then do:**
  - Set country flag *"sth_ai_lacks_component_sr_living_metal"*
  - **Otherwise:**
    - Remove country flag *"sth_ai_lacks_component_sr_living_metal"*
- **If the following is true:**
  - **No Resource For Component Uncached:**
    - $RESOURCE$ $VALUE|0$: Omega Molecule
- **Then do:**
  - Set country flag *"sth_ai_lacks_component_sr_boronite"*
  - **Otherwise:**
    - Remove country flag *"sth_ai_lacks_component_sr_boronite"*
- **If the following is true:**
  - **No Resource For Component Uncached:**
    - $RESOURCE$ $VALUE|0$: Alloys
- **Then do:**
  - Set country flag *"sth_ai_lacks_component_alloys"*
  - **Otherwise:**
    - Remove country flag *"sth_ai_lacks_component_alloys"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Flags set by this event

`sth_ai_component_resource_cache_ready`, `sth_ai_lacks_component_alloys`, `sth_ai_lacks_component_minor_artifacts`, `sth_ai_lacks_component_nanites`, `sth_ai_lacks_component_sr_boronite`, `sth_ai_lacks_component_sr_crew`, `sth_ai_lacks_component_sr_dark_matter`, `sth_ai_lacks_component_sr_kemocite`, `sth_ai_lacks_component_sr_living_metal`, `sth_ai_lacks_component_sr_tallonian`, `sth_ai_lacks_component_sr_time_crystal`, `sth_ai_lacks_component_sr_topaline`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
