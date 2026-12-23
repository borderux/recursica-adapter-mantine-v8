import{j as t}from"./iframe-DYqCDWlK.js";import{T as a}from"./Toast-CRcbpl7B.js";import{B as x}from"./Button-BPveTYJG.js";import"./preload-helper-Dp1pzeXC.js";import"./get-size-CoMjfJYf.js";import"./factory-Cl5HN1Ba.js";import"./CloseButton-Jt0f3OnK.js";import"./polymorphic-factory-BpfqCrhZ.js";import"./UnstyledButton-1r_B805W.js";import"./Loader-C2NdYlu3.js";import"./Transition-B_jNadLe.js";import"./index-CGv926gS.js";import"./index-peEO89hK.js";import"./use-reduced-motion-6z6ZzhVA.js";const q={title:"UI-Kit/Toast",component:a,tags:["autodocs"],parameters:{docs:{description:{component:"The `Toast` component is a standalone visual component wrapping Mantine's `Notification`. Note that this component is visually decoupled from `@mantine/notifications` and is meant to be used when you need to render a static or manually-controlled notification panel. If you need dynamic notification popups, you should use `@mantine/notifications` and configure its provider to use our styles."}}},argTypes:{title:{control:"text",description:"Title displayed above the message body"},children:{control:"text",description:"Main notification message"},withCloseButton:{control:"boolean",description:"Whether the close button is visible"}}},n={args:{variant:"default",title:"Update Available",children:"A new version of the application is available to download. Please restart your browser to apply the latest security patches and feature updates. If you ignore this message, the update will automatically install during your next session.",withCloseButton:!0},render:({withLayer:i,layer:l,...e})=>t.jsx(a,{...e})},r={args:{variant:"default",title:"Action Required",children:"You must complete your profile setup before accessing this feature.",icon:"⚠️"},parameters:{controls:{disable:!0}},render:({withLayer:i,layer:l,...e})=>t.jsx(a,{...e})},s={args:{variant:"default",children:"A new version is available.",action:t.jsx(x,{variant:"text",size:"small",children:"Upgrade"}),withCloseButton:!0},parameters:{controls:{disable:!0}},render:({withLayer:i,layer:l,...e})=>t.jsx(a,{...e})},o={args:{variant:"default",title:"Update Available",children:"A new version of the application is available to download. Please restart your browser to apply the latest security patches and feature updates. If you ignore this message, the update will automatically install during your next session.",action:t.jsx(x,{variant:"text",size:"small",children:"Upgrade"}),withCloseButton:!0},parameters:{controls:{disable:!0}},render:({withLayer:i,layer:l,...e})=>t.jsx(a,{...e})};var u,c,d;n.parameters={...n.parameters,docs:{...(u=n.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    variant: "default",
    title: "Update Available",
    children: "A new version of the application is available to download. Please restart your browser to apply the latest security patches and feature updates. If you ignore this message, the update will automatically install during your next session.",
    withCloseButton: true
  },
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  render: ({
    withLayer,
    layer,
    ...args
  }: ToastStoryArgs) => {
    return <Toast {...args} />;
  }
}`,...(d=(c=n.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};var p,m,h;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    variant: "default",
    title: "Action Required",
    children: "You must complete your profile setup before accessing this feature.",
    icon: "⚠️"
  },
  parameters: {
    controls: {
      disable: true
    }
  },
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  render: ({
    withLayer,
    layer,
    ...args
  }: ToastStoryArgs) => {
    return <Toast {...args} />;
  }
}`,...(h=(m=r.parameters)==null?void 0:m.docs)==null?void 0:h.source}}};var y,g,f;s.parameters={...s.parameters,docs:{...(y=s.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    variant: "default",
    children: "A new version is available.",
    action: <Button variant="text" size="small">
        Upgrade
      </Button>,
    withCloseButton: true
  },
  parameters: {
    controls: {
      disable: true
    }
  },
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  render: ({
    withLayer,
    layer,
    ...args
  }: ToastStoryArgs) => {
    return <Toast {...args} />;
  }
}`,...(f=(g=s.parameters)==null?void 0:g.docs)==null?void 0:f.source}}};var v,w,b;o.parameters={...o.parameters,docs:{...(v=o.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    variant: "default",
    title: "Update Available",
    children: "A new version of the application is available to download. Please restart your browser to apply the latest security patches and feature updates. If you ignore this message, the update will automatically install during your next session.",
    action: <Button variant="text" size="small">
        Upgrade
      </Button>,
    withCloseButton: true
  },
  parameters: {
    controls: {
      disable: true
    }
  },
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  render: ({
    withLayer,
    layer,
    ...args
  }: ToastStoryArgs) => {
    return <Toast {...args} />;
  }
}`,...(b=(w=o.parameters)==null?void 0:w.docs)==null?void 0:b.source}}};const D=["Default","WithIcon","WithAction","WithActionLongMessage"];export{n as Default,s as WithAction,o as WithActionLongMessage,r as WithIcon,D as __namedExportsOrder,q as default};
