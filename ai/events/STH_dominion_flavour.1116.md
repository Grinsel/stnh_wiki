# Diplomatic Incident on \[dom_envoy_target_country.capital_scope.GetName\[

- **Type:** Event
- **ID:** `STH_dominion_flavour.1116`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1116](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1116)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** Diplomatic Incident on \[dom_envoy_target_country.capital_scope.GetName\[ (text key `STH_dominion_flavour.1116.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

\[recent_country_dom_envoy_event.GetRulerTitle\] \[recent_country_dom_envoy_event.GetRulerName\], we bring you troubling news from our diplomatic services, an envoy from our neighbours \[recent_country_dom_envoy_event.GetName\] has acted must insultingly and violently towards members of our government. Officials representing the government on \[recent_country_dom_envoy_event.capital_scope.GetName\] have issued a formal apology and claimed the actions of their envoy do not represent their views or political stance. The action has caused many within our government to take a negative view on \[recent_country_dom_envoy_event.GetName\] despite their apology.

## Description variant 2 of 3

\[recent_country_dom_envoy_event.GetRulerTitle\] \[recent_country_dom_envoy_event.GetRulerName\], we bring you troubling news from our diplomatic services, an envoy from our neighbours \[recent_country_dom_envoy_event.GetName\] has acted must insultingly and violently and tried to kill our own government members! Despite the overwhelming evidence against their envoy, officials from \[recent_country_dom_envoy_event.capital_scope.GetName\] have refused to apologise and are denying any involvement in their agents actions.

This blatant lack of respect or humility has not gone unnoticed with many calling for further action on the subject.

## Description variant 3 of 3

\[dom_envoy_target_country.GetRulerTitle\]! Our country's pride and honour have been insulted by an envoy belonging to \[dom_envoy_target_country.GetName\]. The envoy was reported to have been insulting members of our own government and acting violently, going as far as threatening the life of one of our diplomats. Officials from \[recent_country_dom_envoy_event.capital_scope.GetName\] have taken the offending individual into custody but it appears they have died in the attempt to arrest them. We have been promised a full investigation and unreserved apology, which goes a little way toward soothing the tension.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"dom_envoy_target_country"* is set
  - Remember this as target *"dom_envoy_target_country"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"recent_country_dom_envoy_event"* is set
  - Remember this as target *"recent_country_dom_envoy_event"*

## Options (2)

1. Accept the apology.
2. React with anger.

## Option 1 of 2: Accept the apology.

Button text key: `STH_dominion_flavour.1116.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"recent_country_dom_envoy_event"* is set
  - Trigger event [STH_dominion_flavour.1117](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1117.md) after 2 days
  - **If the following is true:**
    - **For any country where:**
      - Country flag *"STH_dominion_flavour.1112_minor"* is set
  - **Then do:**
    - Apply opinion modifier *"opinion_very_small_boost"* towards Target "dom envoy target country"
  - **Otherwise:**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x10)** if
  - **The owner:**
    - **Any one of:**
      - Has **Fanatic Pacifist** ethic
      - Has **Pacifist** ethic
      - Has **Fanatic Xenophile** ethic
      - Has **Xenophile** ethic
      - Has **Fanatic Spiritualist** ethic
      - Has **Spiritualist** ethic

### Triggers events

- [Diplomatic Incident](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1117.md) (`STH_dominion_flavour.1117`)

## Option 2 of 2: React with anger.

Button text key: `STH_dominion_flavour.1116.b`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"recent_country_dom_envoy_event"* is set
  - Trigger event [STH_dominion_flavour.1118](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1118.md) after 2 days
  - **If the following is true:**
    - **For any country where:**
      - Country flag *"STH_dominion_flavour.1112_minor"* is set
  - **Then do:**
    - Apply opinion modifier *"opinion_very_concerned"* towards Target "dom envoy target country"
  - **Otherwise:**
    - Apply opinion modifier *"opinion_concerned"* towards Target "dom envoy target country"
  - **If the following is true:**
    - Relative power: \[{"who":"event_target:dom_envoy_target_country"},{"value":{"\>":"superior"}}\]
  - **Then do:**
    - Apply opinion modifier *"opinion_intimidated"* towards Target "dom envoy target country"

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x10)** if
  - **The owner:**
    - **Any one of:**
      - Has **Militarist** ethic
      - Has **Fanatic Militarist** ethic
      - Has **Fanatic Authoritarian** ethic
      - Has **Authoritarian** ethic
      - Has **Fanatic Xenophobe** ethic
      - Has **Xenophobe** ethic

### Triggers events

- [Diplomatic Incident](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1118.md) (`STH_dominion_flavour.1118`)

## Triggered By (2)

Events that fire this event:

- [`STH_dominion_flavour.1112`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1112.md) - via its own effects (not a specific option)
- [Diplomatic Incident](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1115.md) (`STH_dominion_flavour.1115`) - via option 1 "Issue a formal apology.", option 2 "We cannot accept any involvement.", option 3 "Open an investigation now."

## Triggers (2)

Events this event fires:

- [Diplomatic Incident](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1117.md) (`STH_dominion_flavour.1117`) - from option 1
- [Diplomatic Incident](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1118.md) (`STH_dominion_flavour.1118`) - from option 2

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 14.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`)
- depth 10: [`STH_onaction.550`](https://www.stnewhorizons.org/ai/events/STH_onaction.550.md)
- depth 11: [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md) (`STH_dominion_flavour.1001`)
- depth 12: [Replace an Envoy](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1111.md) (`STH_dominion_flavour.1111`)
- depth 13: [`STH_dominion_flavour.1112`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1112.md)
- depth 14: [Diplomatic Incident on \[dom_envoy_target_country.capital_scope.GetName\[](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1116.md) (`STH_dominion_flavour.1116`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
