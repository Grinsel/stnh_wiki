# The End is Nigh

- **Type:** Event
- **ID:** `crisis.4135`
- **Listed in:** [Events > crisis](https://www.stnewhorizons.org/ai/events/groups/crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=crisis&selectedEvent=crisis.4135](https://www.stnewhorizons.org/events.html?namespace=crisis&selectedEvent=crisis.4135)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `crisis` (faction: generic, category: crisis, 23 events)
- **Title:** The End is Nigh (text key `crisis.4135.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_dyson_sphere` ([image](https://www.stnewhorizons.org/pictures/dyson_sphere.webp))
- **Source file:** `nemesis_crisis_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

This day marks the beginning of the final chapter. We now have a plan on how to tear open the barrier between worlds and let the energies of the Shroud become one with our universe, ultimately granting \[From.GetName\] powers beyond reckoning.

Using our own sun as the focal point, we will gather sufficient quantities of energy in this reality to power a surge that will pierce the barrier to the Shroud, effectively merging it with ours.

We need to harvest the power of multiple suns using new mobile space fortresses called Star-Eaters.

The only little side-effect of the sun harvest process is that the surrounding celestial bodies may suffer compromised structural integrity - and complete obliteration. But that is a small price to pay for the powers that will be ours.

The end of the beginning is upon us.

**Condition** (this text is used if):

- **Not:** Has **Gestalt Consciousness** ethic

## Description variant 2 of 3

Priority message.

Scientific theory subroutines have established an algorithm for how \[Root.GetName\] can access and harness 99.9% of the energy output of ID: 'the Shroud'.

Using the star in one of our solar systems as a nexus, operations will commence to harvest energy using a newly developed technology (ID: 'Star-Eater') - an offensive, mobile space fortress capable of siphoning all the energy out of stars and redirecting it to the nexus. When sufficient energy has been accrued, the nexus facility can disrupt and pierce the dimensional barrier - effectively merging this reality with ID: 'the Shroud' and allowing the \[Root.GetName\] full control to access and direct its energies.

Note: Side-effects of utilizing Star-Eaters technology include near-complete breakdown of physical material in targeted solar systems. Optimization subroutines confirm a net gain for the initiative despite potential resource losses.

**Condition** (this text is used if):

- Has authority type **Machine Intelligence**

## Description variant 3 of 3

Our best \[root.GetResearcherPlural\] have reached an answer for our final question. The path is now clear. Using our own star of origin, we shall break down the barriers between this universe and the Shroud. The material demands can only be met by utilizing our new Star-Eaters in a cascading chain reaction of extreme solar devastation. Destroy one to create another.

The lesser, smaller minds of this galaxy may cry out against this, but they lack vision and purpose. We do not. And now, we are nearly complete.

**Condition** (this text is used if):

- Has authority type **Hive Mind**

## Options (3)

1. Our time has come.
2. Execute.
3. All will be one.

## Option 1 of 3: Our time has come.

Button text key: `crisis.4135.a`

### Shows if

The option is only shown if:

- **Not:** Has **Gestalt Consciousness** ethic

## Option 2 of 3: Execute.

Button text key: `crisis.4135.mach.a`

### Shows if

The option is only shown if:

- Has authority type **Machine Intelligence**

## Option 3 of 3: All will be one.

Button text key: `crisis.4135.hive.a`

### Shows if

The option is only shown if:

- Has authority type **Hive Mind**

## After Effects

Executed after the player has picked an option (whichever it is):

- *We are progressing towards unlocking the final level of our Ambition Progression*

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
