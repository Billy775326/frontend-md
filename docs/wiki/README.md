# Editing the frontend-md Wiki

The [English](https://github.com/Billy775326/frontend-md/wiki) and [Chinese](https://github.com/Billy775326/frontend-md/wiki/Home-zh-CN) home pages introduce the same task. Choose a comparison that makes the effect of an interaction visible. Tell readers what to look for in the screenshots and how to try the steps offline.

## Page structure

- Begin with a short description of the task or category. GitHub provides the page title. Start sections at level two, following the [Wikipedia layout guide](https://en.wikipedia.org/wiki/Wikipedia:Manual_of_Style/Layout).
- Use a [table](https://en.wikipedia.org/wiki/Wikipedia:Manual_of_Style/Tables) for comparable information. The gallery lists English and Chinese names with a right-aligned count. Keep one entry for enterprise applications. Show the business area with each workflow and keep older category URLs working.
- Capture both versions in English after the same action with identical fictional inputs. Keep existing Chinese screenshots with their Chinese guides. Put the walkthrough and review after the two designs. Distinguish design proposals from observed results. Link related pages under “See also” and sources under “References”.
- Keep unlinked thumbnails inside the native Wiki disclosure. Provide text alternatives and separate links to original images. Check that clicking a thumbnail expands and collapses the comparison without leaving the page.

## Preview and check

Follow the [repository setup](../../README.md#verification). Check out the Wiki as a sibling directory named `../frontend-md.wiki`. Run these commands at the root of the main repository.

```sh
node scripts/enterprise-docs.mjs --stage
node scripts/gallery-docs.mjs --wiki
```

Review the Markdown in `wiki-preview/` before copying changed pages to the Wiki checkout. Edit the [home page source](../../scripts/wiki-home.mjs), [shared markup](../../scripts/wiki-style.mjs) and [business area labels](../../enterprise/categories.json) in the main repository. Edit the sidebar, footer, Workspace navigation, Getting Started, UI and UX tutorials in the Wiki checkout. Refresh the three navigation images from the main repository with `node tests/navigation.mjs --capture`. Keep the case decision in the source UX.md or enterprise example.js so the generated review stays in sync.

Run `npm run wiki:check` to regenerate the preview, compare it with the local Wiki and verify navigation, totals and case sections. Differences fail the check. These commands leave the Wiki checkout untouched. Review the rendered pages at desktop and mobile widths, including the language switch, section links and image controls.
