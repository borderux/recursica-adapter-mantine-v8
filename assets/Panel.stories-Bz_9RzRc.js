import{r as u,j as e}from"./iframe-KtklE96_.js";import{P as o}from"./Panel-BzaIV7Q0.js";import{B as t}from"./Button-Bz16tKh5.js";import{T as h}from"./Text-Bfqk2pOy.js";import"./preload-helper-Dp1pzeXC.js";import"./useTopmostEscape-BUTXMAgn.js";import"./OptionalPortal-CRFptLK4.js";import"./is-element-BCiw0Bps.js";import"./factory-seD9_vLe.js";import"./index-BoPUkIMr.js";import"./index-DonhsqcL.js";import"./use-merged-ref-BdmY6wpC.js";import"./NativeScrollArea-Bs_B4h3N.js";import"./get-size-HMKISYXw.js";import"./use-reduced-motion-BzT-ztbC.js";import"./use-id-D02hg3YU.js";import"./FocusTrap-eUpGntbY.js";import"./polymorphic-factory-u8Ryffq8.js";import"./VisuallyHidden-BTSWz8di.js";import"./CloseButton-DSqjyb5Q.js";import"./UnstyledButton-BtpUVazv.js";import"./Paper-D5UlbvO5.js";import"./Transition-tT0yJQ-g.js";import"./create-safe-context-BS86-qVU.js";import"./DirectionProvider-B6RT7mRv.js";import"./ScrollArea-CnyfjOPu.js";import"./floating-ui.react-BPGztSC7.js";import"./to-int-PQE0s6ay.js";import"./create-optional-context-58MPSsw5.js";import"./Loader-vmPNJj0p.js";import"./Loader-BXRTe5pS.js";import"./Text-CTPEOCyH.js";const se={title:"UI-Kit/Panel",component:o,tags:["autodocs"],argTypes:{placement:{control:"select",options:["left","right","top","bottom"],description:"Side of the screen the panel slides in from."},title:{control:"text",description:"Panel title displayed in the header."},wrapHeaderText:{control:"boolean",description:"If true, forces the header text to a single line and truncates with an ellipsis."},defaultChecked:{table:{disable:!0}},defaultValue:{table:{disable:!0}},suppressContentEditableWarning:{table:{disable:!0}},suppressHydrationWarning:{table:{disable:!0}}},parameters:{layout:"fullscreen",docs:{description:{component:`
The \`Panel\` component slides in or expands from the edge of the screen to reveal additional content or functionality. Built on Mantine's \`Drawer\`, it enforces Recursica design tokens for styling.

### Anatomy
1. **Header** — Title and close icon, remains fixed on scroll
2. **Divider** — Separates header/footer from content
3. **Body (Slot)** — Scrollable content area for custom content
4. **Footer** — Fixed action buttons (Recursica-specific)

### Usage
\`\`\`tsx
const [opened, { open, close }] = useDisclosure(false);

<Button onClick={open}>Open Panel</Button>
<Panel opened={opened} onClose={close} title="Settings" placement="right">
  Content goes here
  <Panel.Footer>
    <Button variant="outline">Cancel</Button>
    <Button variant="solid">Save</Button>
  </Panel.Footer>
</Panel>
\`\`\`
        `}}}},i={args:{placement:"right",title:"Panel Title",wrapHeaderText:!1},render:({wrapHeaderText:s,...l})=>{const[n,r]=u.useState(!0);return e.jsxs(e.Fragment,{children:[e.jsx(t,{variant:"solid",onClick:()=>r(!0),children:"Open Panel"}),e.jsxs(o,{...l,opened:n,onClose:()=>r(!1),title:"Panel Title",placement:"right",wrapHeaderText:s,children:[e.jsx(h,{children:"This is the panel body content area. Panels slide in from the edge of the screen to reveal supplementary information, navigation options, or toolsets."}),e.jsxs(o.Footer,{children:[e.jsx(t,{variant:"outline",onClick:()=>r(!1),children:"Cancel"}),e.jsx(t,{variant:"solid",children:"Save"})]})]})]})}},p={args:{placement:"left",title:"Navigation",wrapHeaderText:!1},render:({withLayer:s,layer:l,...n})=>{const[r,a]=u.useState(!0);return e.jsxs(e.Fragment,{children:[e.jsx(t,{variant:"outline",onClick:()=>a(!0),children:"Open Left Panel"}),e.jsx(o,{...n,opened:r,onClose:()=>a(!1),children:e.jsx(h,{children:"A panel sliding in from the left, commonly used for navigation menus or sidebars."})})]})}},d={args:{placement:"right",title:"Scrollable Panel",wrapHeaderText:!1},render:({withLayer:s,layer:l,...n})=>{const[r,a]=u.useState(!0);return e.jsxs(e.Fragment,{children:[e.jsx(t,{variant:"solid",onClick:()=>a(!0),children:"Open Scrollable Panel"}),e.jsxs(o,{...n,opened:r,onClose:()=>a(!1),children:[Array.from({length:20}).map((B,m)=>e.jsxs("p",{style:{marginBottom:"1rem"},children:["Paragraph ",m+1,": This is sample content to demonstrate the scrollable behavior of the panel when content exceeds the viewport height."]},m)),e.jsxs(o.Footer,{children:[e.jsx(t,{variant:"outline",onClick:()=>a(!1),children:"Close"}),e.jsx(t,{variant:"solid",children:"Apply"})]})]})]})}},c={args:{placement:"right",title:"This is a ridiculously long panel title designed to test how the header CSS handles text overflow and whether it truncates correctly or breaks the layout",wrapHeaderText:!0},render:({...s})=>{const[l,n]=u.useState(!0);return e.jsxs(e.Fragment,{children:[e.jsx(t,{variant:"solid",onClick:()=>n(!0),children:"Open Long Title Panel"}),e.jsx(o,{...s,opened:l,onClose:()=>n(!1),children:e.jsx(h,{children:"Check the header to see if the long title is handled gracefully without pushing the close button off screen."})})]})}};var g,f,x;i.parameters={...i.parameters,docs:{...(g=i.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    placement: "right",
    title: "Panel Title",
    wrapHeaderText: false
  },
  render: ({
    wrapHeaderText,
    ...args
  }: PanelStoryArgs) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [opened, setOpened] = useState(true);
    return <>
        <Button variant="solid" onClick={() => setOpened(true)}>
          Open Panel
        </Button>
        <Panel {...args as PanelProps} opened={opened} onClose={() => setOpened(false)} title="Panel Title" placement="right" wrapHeaderText={wrapHeaderText}>
          <Text>
            This is the panel body content area. Panels slide in from the edge
            of the screen to reveal supplementary information, navigation
            options, or toolsets.
          </Text>
          <Panel.Footer>
            <Button variant="outline" onClick={() => setOpened(false)}>
              Cancel
            </Button>
            <Button variant="solid">Save</Button>
          </Panel.Footer>
        </Panel>
      </>;
  }
}`,...(x=(f=i.parameters)==null?void 0:f.docs)==null?void 0:x.source}}};var P,y,v;p.parameters={...p.parameters,docs:{...(P=p.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    placement: "left",
    title: "Navigation",
    wrapHeaderText: false
  },
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  render: ({
    withLayer,
    layer,
    ...args
  }: PanelStoryArgs) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [opened, setOpened] = useState(true);
    return <>
        <Button variant="outline" onClick={() => setOpened(true)}>
          Open Left Panel
        </Button>
        <Panel {...args as PanelProps} opened={opened} onClose={() => setOpened(false)}>
          <Text>
            A panel sliding in from the left, commonly used for navigation menus
            or sidebars.
          </Text>
        </Panel>
      </>;
  }
}`,...(v=(y=p.parameters)==null?void 0:y.docs)==null?void 0:v.source}}};var b,T,C;d.parameters={...d.parameters,docs:{...(b=d.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    placement: "right",
    title: "Scrollable Panel",
    wrapHeaderText: false
  },
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  render: ({
    withLayer,
    layer,
    ...args
  }: PanelStoryArgs) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [opened, setOpened] = useState(true);
    return <>
        <Button variant="solid" onClick={() => setOpened(true)}>
          Open Scrollable Panel
        </Button>
        <Panel {...args as PanelProps} opened={opened} onClose={() => setOpened(false)}>
          {Array.from({
          length: 20
        }).map((_, i) => <p key={i} style={{
          marginBottom: "1rem"
        }}>
              Paragraph {i + 1}: This is sample content to demonstrate the
              scrollable behavior of the panel when content exceeds the viewport
              height.
            </p>)}
          <Panel.Footer>
            <Button variant="outline" onClick={() => setOpened(false)}>
              Close
            </Button>
            <Button variant="solid">Apply</Button>
          </Panel.Footer>
        </Panel>
      </>;
  }
}`,...(C=(T=d.parameters)==null?void 0:T.docs)==null?void 0:C.source}}};var S,w,k;c.parameters={...c.parameters,docs:{...(S=c.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    placement: "right",
    title: "This is a ridiculously long panel title designed to test how the header CSS handles text overflow and whether it truncates correctly or breaks the layout",
    wrapHeaderText: true
  },
  render: ({
    ...args
  }: PanelStoryArgs) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [opened, setOpened] = useState(true);
    return <>
        <Button variant="solid" onClick={() => setOpened(true)}>
          Open Long Title Panel
        </Button>
        <Panel {...args as PanelProps} opened={opened} onClose={() => setOpened(false)}>
          <Text>
            Check the header to see if the long title is handled gracefully
            without pushing the close button off screen.
          </Text>
        </Panel>
      </>;
  }
}`,...(k=(w=c.parameters)==null?void 0:w.docs)==null?void 0:k.source}}};const le=["Default","LeftPlacement","ScrollableContent","LongTitle"];export{i as Default,p as LeftPlacement,c as LongTitle,d as ScrollableContent,le as __namedExportsOrder,se as default};
