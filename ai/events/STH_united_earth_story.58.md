# Generous Donations

- **Type:** Event
- **ID:** `STH_united_earth_story.58`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.58](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.58)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** Generous Donations (text key `STH_united_earth_story.58.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_expanseXindiWeaponSuccess1` ([image](https://www.stnewhorizons.org/pictures/expanseXindiWeaponSuccess1.webp))
- **Source file:** `STH_united_earth_story_events.txt`

## Description

Contact with the \[donatingCountry.GetName\] has been sporadic since the destruction of the homeworld, however recent news has suggested \[donatingCountry.GetRulerTitle\] \[donatingCountry.GetRulerName\]'s administration has authorised an aid package for immediate distribution among the worlds of the \[Root.GetName\].

Survivors of the attack remain sceptical of alien motives, however moves like this go a long way to changing opinions.

## Trigger Conditions

The event can only fire if:

- Country flag *"united_human_remnant"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Owned Pop Group:**
  - **Where:**
    - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic
  - **If the following is true:**
    - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic
  - **Then do:**
    - **Pop Group Transfer Ethic:**
      - $CURRENT$: This
      - ETHOS: Xenophile
      - +1 PERCENTAGE

## Options (2)

1. The 50 minerals will be useful.
2. Perhaps xenophobia isn't the way forward...

## Option 1 of 2: The 50 minerals will be useful.

Button text key: `STH_united_earth_story.58.a`

## Option 2 of 2: Perhaps xenophobia isn't the way forward...

Button text key: `STH_united_earth_story.58.b`

### Shows if

The option is only shown if:

- Country flag *"deXenophobeDonation"* is set
- Has **Fanatic Xenophobe** ethic

### Effects

- Country Remove Ethic: Fanatic Xenophobe
- Country Add Ethic: Xenophobe

## After Effects

Executed after the player has picked an option (whichever it is):

- Set country flag *"deXenophobeDonation"* (1000 days)

## Triggered By (1)

Events that fire this event:

- [Earth, Destroyed !](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.56.md) (`STH_united_earth_story.56`) - via option 3 "Donate 50 minerals."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Earth, Destroyed !](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.56.md) (`STH_united_earth_story.56`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Earth, Destroyed !](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.56.md) (`STH_united_earth_story.56`)
- depth 1: [Generous Donations](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.57.md) (`STH_united_earth_story.57`)
- depth 1: [Generous Donations](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.58.md) (`STH_united_earth_story.58`) <- **this event**
- depth 1: [Generous Donations](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.59.md) (`STH_united_earth_story.59`)

## Flags set by this event

`deXenophobeDonation`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
