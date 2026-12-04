# Meditations on a Crimson Shadow

- **Type:** Event
- **ID:** `STH_cardassian_flavour.3`
- **Listed in:** [Events > STH_cardassian_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-cardassian-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_flavour&selectedEvent=STH_cardassian_flavour.3](https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_flavour&selectedEvent=STH_cardassian_flavour.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_cardassian_flavour` (faction: cardassian, category: misc, 22 events)
- **Title:** Meditations on a Crimson Shadow (text key `STH_cardassian_flavour.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_cardassiaPrime` ([image](https://www.stnewhorizons.org/pictures/cardassiaPrime.webp))
- **Source file:** `STH_cardassian_flavour_events.txt`

## Description

The Drill Glin stood tall over the recruits, her face a stone and her stare stretching for light years.

'You are all here for one reason, and one reason alone. To defend the Cardassian people,' her voice boomed across the courtyard.

'None of us chose this war. It was thrust upon us. The \[other_empire.GetSpeciesAdj\] dogs will stop at nothing to destroy the \[Root.GetName\], to push our people back to Cardassia and there eradicate us from the galaxy. But you - YOU will not let that happen. Am I right?' she demanded as the thousands of volunteers shouted in unison:

'For Cardassia!'

The publication of Eleta Preloc's latest work of science fiction 'Meditations on a Crimson Shadow' has led to a surge in voluntary applications to the Orders across the \[Root.GetName\]. Preloc describes a series of wars in the distant future between the \[Root.GetName\] and a villainous \[other_empire.GetName\] focused on the extermination of the \[Root.GetSpeciesAdj\] people.

\[Root.GetRulerTitle\] \[Root.GetRulerName\] has described the work as particularly relevant given current relations with the \[other_empire.GetName\] and has recommended Preloc for the prestigious Gerok Prize.

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - **All of:**
    - Has Tng Era Scenario: **no**
    - Years passed: more than 75
  - **All of:**
    - Has Tng Era Scenario: **yes**
    - Years passed: more than 25
- Country flag *"cardassian_union"* is set
- Country flag *"enigmaTales"* is set
- **Not:** Has Relic: Meditations on a Crimson Shadow
- **For any country where:**
  - The capital planet exists
  - Has communications with The root scope
  - **None of the following:**
    - **Opinion:**
      - Who: Root
      - Value: more than 0
  - **Not:** Species class is **Humanoid**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"meditationsOnACrimsonShadow"*
- **Pick a random country:**
  - **Where:**
    - **None of the following:**
      - **Opinion:**
        - Who: Root
        - Value: more than 0
    - Country type is **Fail text**
    - Has communications with The root scope
    - **Not:** Species class is **Humanoid**
  - Remember this as target *"other_empire"*

## Options (1)

1. Thrilling!

## Option 1 of 1: Thrilling!

Button text key: `STH_cardassian_flavour.3.a`

### Effects

- Medium Large Fixed Influence Reward: **yes**
- **Gain monthly resources (scaled):**
  - Resource: Society Research
  - `value = 24`
  - `min = 500`
  - `max = 1000000`
- Apply modifier **"Meditations on a Crimson Shadow"** for 3600 days
- Add Relic: Meditations on a Crimson Shadow

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Flags set by this event

`meditationsOnACrimsonShadow`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
