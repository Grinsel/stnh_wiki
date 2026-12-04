# A New Federation

- **Type:** Event
- **ID:** `fedev.500`
- **Listed in:** [Events > fedev](https://www.stnewhorizons.org/ai/events/groups/fedev.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=fedev&selectedEvent=fedev.500](https://www.stnewhorizons.org/events.html?namespace=fedev&selectedEvent=fedev.500)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `fedev` (faction: generic, category: misc, 3 events)
- **Title:** A New Federation (text key `fedev.500.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationSigned` ([image](https://www.stnewhorizons.org/pictures/federationSigned.webp))
- **Source file:** `federations_events.txt`

## Description (5 variants)

The event text has 5 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 5

Let history record that on this day, the governments of the \[fed_founder_1.GetName\] and the \[fed_founder_2.GetName\] signed a treaty of federation. As founding members of the \[Root.GetAllianceName\], they will now face the future as firm allies.

This new Galactic Union will serve as an shining example to the rest of the galaxy of all that can be accomplished by working together.

A new era of interstellar diplomacy has begun!

**Condition** (this text is used if):

- **The federation:**
  - Has Federation Type: Galactic Union

## Description variant 2 of 5

Let history record that on this day, the governments of the \[fed_founder_1.GetName\] and the \[fed_founder_2.GetName\] signed a treaty of federation. As founding members of the \[Root.GetAllianceName\], they will now face the future as firm allies.

This new Trade League will no doubt bring about economic prosperity for all of its members.

A new era of interstellar commerce has begun!

**Condition** (this text is used if):

- **The federation:**
  - Has Federation Type: Trade League

## Description variant 3 of 5

Let history record that on this day, the governments of the \[fed_founder_1.GetName\] and the \[fed_founder_2.GetName\] signed a treaty of federation. As founding members of the \[Root.GetAllianceName\], they will now face the future as firm allies.

This Research Cooperative will provide the scientists of all its member states with new opportunities to pool their knowledge.

A new era of technological advancement has begun!

**Condition** (this text is used if):

- **The federation:**
  - Has Federation Type: Research Cooperative

## Description variant 4 of 5

Let history record that on this day, the governments of the \[fed_founder_1.GetName\] and the \[fed_founder_2.GetName\] signed a treaty of federation. As founding members of the \[Root.GetAllianceName\], they will now face the future as firm allies.

The combined might of this Martial Alliance is sure to give pause to those with designs on the territory of its member states.

A new era of military supremacy has begun!

**Condition** (this text is used if):

- **The federation:**
  - Has Federation Type: Martial Alliance

## Description variant 5 of 5

Let history record that on this day, the governments of the \[fed_founder_1.GetName\] and the \[fed_founder_2.GetName\] signed a treaty of federation. As founding members of the \[Root.GetAllianceName\], they will now face the future as firm allies.

This grand Hegemony will ensure the safety of its junior members through the enlightened leadership of its ruling Hegemon.

A new era of \[fed_founder_1.GetSpeciesName\] dominance has begun!

**Condition** (this text is used if):

- **The federation:**
  - Has Federation Type: Hegemony

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"first_federation_event"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"first_federation_event"*

## Options (1)

1. A great day.

## Option 1 of 1: A great day.

Button text key: `fedev.500.a`

## Triggered By (1)

Events that fire this event:

- [`fedev.499`](https://www.stnewhorizons.org/ai/events/fedev.499.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`fedev.499`](https://www.stnewhorizons.org/ai/events/fedev.499.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`fedev.499`](https://www.stnewhorizons.org/ai/events/fedev.499.md)
- depth 1: [A New Federation](https://www.stnewhorizons.org/ai/events/fedev.500.md) (`fedev.500`) <- **this event**

## Flags set by this event

`first_federation_event`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
