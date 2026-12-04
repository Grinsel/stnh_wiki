# Gateway Reactivated

- **Type:** Event
- **ID:** `apoc.10`
- **Listed in:** [Events > apoc](https://www.stnewhorizons.org/ai/events/groups/apoc.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=apoc&selectedEvent=apoc.10](https://www.stnewhorizons.org/events.html?namespace=apoc&selectedEvent=apoc.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `apoc` (faction: generic, category: misc, 3 events)
- **Title:** Gateway Reactivated (text key `apoc.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `GFX_evt_drifting_gateway` ([image](https://www.stnewhorizons.org/pictures/drifting_gateway.webp))
- **Source file:** `apocalypse_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

Our scientists have successfully restored power to the ancient Gateway in the \[gateway_system.GetName\] system! Despite its age, the device has formed a stable subspace conduit that is fully traversable.

The probes we sent through have confirmed that our activation of this Gateway has restored power to a second, identical device. For now, these two linked Gateways are the only ones that are accessible to us, but more inert devices can likely be found elsewhere. In the future, we may even be able to construct entirely new Gateways in systems of our choosing!

**Condition** (this text is used if):

- Active gateways: 2
- **Not:** Country flag *"did_not_repair_gateway"* is set

## Description variant 2 of 4

Our scientists have successfully restored power to the ancient Gateway in the \[gateway_system.GetName\] system! Despite its age, the device has formed a stable subspace conduit that is fully traversable.

The probes we have sent through confirm that this Gateway has achieved a strong link to the rest of the network. Our ships can now travel through it to other active Gateways, as long as their owners aren't hostile or have closed their borders to us.

**Condition** (this text is used if):

- Active gateways: more than 2
- **Not:** Country flag *"did_not_repair_gateway"* is set

## Description variant 3 of 4

The abandoned Gateway in the \[gateway_system.GetName\] system has suddenly been reactivated! Power must have been remotely restored to it somehow, possibly from another Gateway. It has formed a stable subspace conduit that appears traversable.

**Condition** (this text is used if):

- Country flag *"did_not_repair_gateway"* is set

## Description variant 4 of 4

The abandoned Gateway in the \[gateway_system.GetName\] system has suddenly been reactivated! Power must have been remotely restored to it somehow, possibly from another Gateway. It has formed a stable subspace conduit that appears traversable.

Unfortunately, the Gateway does not allow us access. The subspace field surrounding the device pushes our ships away whenever they approach. Before we can make use of it, we will have to research some way of activating the Gateway from our side so that it allows our ships to pass.

**Condition** (this text is used if):

- Country flag *"did_not_repair_gateway"* is set

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Country flag *"gateway_reactivated"* is set
  - Country flag *"gateway_built"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Remember this as target *"gateway_system"*
- Set country flag *"gateway_reactivated"*

## Options (3)

1. Excellent.
2. Interesting.
3. Something might come through at any time!

## Option 1 of 3: Excellent.

Button text key: `EXCELLENT`

### Shows if

The option is only shown if:

- **Not:** Country flag *"did_not_repair_gateway"* is set

## Option 2 of 3: Interesting.

Button text key: `INTERESTING`

### Shows if

The option is only shown if:

- Country flag *"did_not_repair_gateway"* is set

## Option 3 of 3: Something might come through at any time!

Button text key: `apoc.10.a`

### Shows if

The option is only shown if:

- Country flag *"did_not_repair_gateway"* is set

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **If the following is true:**
    - Country flag *"did_not_repair_gateway"* is set
  - **Then do:**
    - Remove country flag *"did_not_repair_gateway"*

## Flags set by this event

`gateway_reactivated`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
