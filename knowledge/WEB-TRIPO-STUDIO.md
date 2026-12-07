# Tripo Studio — AI 3D Generation

**Status:** PARTIALLY VERIFIED  
**Role:** Image/text-to-3D, segmentation and AI-assisted mesh workflows  
**Official site:** https://www.tripo3d.ai/

## Current free-plan snapshot
The official pricing page currently lists:
- 200 monthly credits.
- One concurrent task.
- Public models and non-commercial use.
- Limited edit history, storage and exports.
- Some access to HD models, texture generation/editing and retopology.

Commercial/private models are listed under paid Pro and higher plans. The page currently lists Pro at $20/month when billed annually; prices and entitlements can change. Confirm the live pricing/terms before use.

## Strengths to evaluate
- Image-to-3D and text-to-3D for concept assets.
- Segmentation for separating parts.
- Smart mesh/topology and retopology features.
- Blender/DCC bridge integrations on supported plans.

## Risks and limitations
- AI-generated geometry still needs inspection and cleanup.
- A visually convincing asset may have poor edge flow, UVs, scale, pivots or material separation.
- Free models are public and non-commercial according to the current pricing page.
- Do not upload copyrighted or confidential reference images unless rights and platform terms permit it.
- A generated output does not grant rights to protected logos, character likenesses or vehicle designs used as references.

## Suggested trial
Generate a simple non-branded hard-surface prop, export only if the current plan permits, then inspect in Blender:
1. polygon count and edge flow;
2. UV overlap and texture quality;
3. object separation and transforms;
4. material channels;
5. GLB export and Three.js rendering.

Do not pay until the free-tier output is tested against a manual Blender baseline.

## Sources
- https://www.tripo3d.ai/pricing
- https://www.tripo3d.ai/product-doc/getting-started/pricing-credits
- https://docs.blender.org/manual/en/dev/modeling/meshes/retopology.html
- https://www.reddit.com/r/Tripo_ai/comments/1xyivbh/is_tripo_ai_worth_paying_for_as_a_game_developer/

**Validation:** Official pricing and selected practitioner reports reviewed. No generation or export performed.
