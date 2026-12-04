# Section 31

- **Type:** Event
- **ID:** `STH_traditions.87`
- **Listed in:** [Events > STH_traditions](https://www.stnewhorizons.org/ai/events/groups/sth-traditions.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_traditions&selectedEvent=STH_traditions.87](https://www.stnewhorizons.org/events.html?namespace=STH_traditions&selectedEvent=STH_traditions.87)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_traditions` (faction: generic, category: misc, 22 events)
- **Title:** Section 31 (text key `STH_traditions.85.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_section31_ship` ([image](https://www.stnewhorizons.org/pictures/s31_nimrod.webp))
- **Source file:** `STH_tradition_events.txt`

## Description

Section 31 stealth ships shared a design lineage that was based on the smaller intel science destroyer. Apart from a size difference, the S31 ship classes shared the design for warp nacelles, nacelle pylons, bridge module and deflector dish.

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Country flag *"starfleet_31_nimrod_unlocked"* is set
  - Has researched **Section 31 Heavy Escort**
- Last Increased Tech: Heavy Cruiser Blueprints
- Country flag *"united_federation_of_planets"* is set OR Is an Earth story empire OR Is Any Starfleet Empire:
- **All of:**
  - Has Active Tradition: Infiltration Agents OR Has adopted tradition **Infiltration Agents**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"starfleet_31_nimrod_unlocked"*

## Options (1)

1. Research the Excelsior II and Obena.

## Option 1 of 1: Research the Excelsior II and Obena.

Button text key: `STH_traditions.70.a`

### Effects

- Add Research Option: Section 31 Heavy Escort
- **Add Tech Progress:**
  - Tech: Section 31 Heavy Escort
  - +0.65 Progress

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tech_increased`

## Flags set by this event

`starfleet_31_nimrod_unlocked`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
