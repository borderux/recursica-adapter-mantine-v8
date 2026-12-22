import{j as r}from"./iframe-DALcnn7T.js";import{C as s}from"./Chip-cxwjJtXO.js";import"./preload-helper-Dp1pzeXC.js";import"./get-size-CjX0fDej.js";import"./factory-DmMCqA7a.js";import"./CheckIcon-FX4vLXFO.js";import"./create-optional-context-8Dqj3QUg.js";import"./use-uncontrolled-DFwTXXZ1.js";import"./use-id-Di2LoVZk.js";const $={title:"UI-Kit/Chip",component:s,tags:["autodocs"],parameters:{docs:{description:{component:"The Chip component is used to represent interactive selections, descriptive tags, or dynamic filters natively bounded to Recursica variables. It can be used as a toggleable input, can render a custom leading `icon`, and handles close constraints automatically via the `onDelete` property."}}},argTypes:{error:{control:"boolean",description:"Applies the error state styling dynamically."},disabled:{control:"boolean",description:"Applies disabled token states."},checked:{control:"boolean",description:"Forces the visual selected state."}}},n={args:{children:"Default Chip",error:!1,disabled:!1,checked:!1},render:e=>r.jsx(s,{...e})},a={args:{children:"Unselected",checked:!1},render:e=>r.jsx(s,{...e})},o={args:{children:"Selected",checked:!0},render:e=>r.jsx(s,{...e,onChange:()=>{}})},c={args:{children:"Error",error:!0,checked:!1},render:e=>r.jsx(s,{...e})},t={args:{children:"Error Selected",error:!0,checked:!0},render:e=>r.jsx(s,{...e,onChange:()=>{}})},d={args:{children:"v2",checked:!1},render:e=>r.jsx(s,{...e})},i={args:{children:"v2",checked:!0},render:e=>r.jsx(s,{...e,onChange:()=>{}})},l={args:{children:"Dismissible",checked:!1,onDelete:()=>console.log("Removal Action Triggered")},render:e=>r.jsx(s,{...e})},z=r.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("circle",{cx:"12",cy:"12",r:"10"}),r.jsx("path",{d:"M12 8v4"}),r.jsx("path",{d:"M12 16h.01"})]}),p={args:{children:"Leading Icon",checked:!1,icon:z},render:e=>r.jsx(s,{...e})},h={args:{children:"Leading Icon Selected",checked:!0,icon:z},render:e=>r.jsx(s,{...e,onChange:()=>{}})};var g,m,u;n.parameters={...n.parameters,docs:{...(g=n.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    children: "Default Chip",
    error: false,
    disabled: false,
    checked: false
  },
  render: (args: ChipStoryProps) => <Chip {...args} />
}`,...(u=(m=n.parameters)==null?void 0:m.docs)==null?void 0:u.source}}};var S,C,k;a.parameters={...a.parameters,docs:{...(S=a.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    children: "Unselected",
    checked: false
  },
  render: (args: ChipStoryProps) => <Chip {...args} />
}`,...(k=(C=a.parameters)==null?void 0:C.docs)==null?void 0:k.source}}};var f,x,b;o.parameters={...o.parameters,docs:{...(f=o.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    children: "Selected",
    checked: true
  },
  render: (args: ChipStoryProps) => <Chip {...args} onChange={() => {}} />
}`,...(b=(x=o.parameters)==null?void 0:x.docs)==null?void 0:b.source}}};var y,v,j;c.parameters={...c.parameters,docs:{...(y=c.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    children: "Error",
    error: true,
    checked: false
  },
  render: (args: ChipStoryProps) => <Chip {...args} />
}`,...(j=(v=c.parameters)==null?void 0:v.docs)==null?void 0:j.source}}};var L,I,E;t.parameters={...t.parameters,docs:{...(L=t.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    children: "Error Selected",
    error: true,
    checked: true
  },
  render: (args: ChipStoryProps) => <Chip {...args} onChange={() => {}} />
}`,...(E=(I=t.parameters)==null?void 0:I.docs)==null?void 0:E.source}}};var P,D,R;d.parameters={...d.parameters,docs:{...(P=d.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    children: "v2",
    checked: false
  },
  render: (args: ChipStoryProps) => <Chip {...args} />
}`,...(R=(D=d.parameters)==null?void 0:D.docs)==null?void 0:R.source}}};var w,U,W;i.parameters={...i.parameters,docs:{...(w=i.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    children: "v2",
    checked: true
  },
  render: (args: ChipStoryProps) => <Chip {...args} onChange={() => {}} />
}`,...(W=(U=i.parameters)==null?void 0:U.docs)==null?void 0:W.source}}};var A,T,M;l.parameters={...l.parameters,docs:{...(A=l.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    children: "Dismissible",
    checked: false,
    onDelete: () => console.log("Removal Action Triggered")
  },
  render: (args: ChipStoryProps) => <Chip {...args} />
}`,...(M=(T=l.parameters)==null?void 0:T.docs)==null?void 0:M.source}}};var _,B,F;p.parameters={...p.parameters,docs:{...(_=p.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    children: "Leading Icon",
    checked: false,
    icon: leadingIcon
  },
  render: (args: ChipStoryProps) => <Chip {...args} />
}`,...(F=(B=p.parameters)==null?void 0:B.docs)==null?void 0:F.source}}};var K,O,q;h.parameters={...h.parameters,docs:{...(K=h.parameters)==null?void 0:K.docs,source:{originalSource:`{
  args: {
    children: "Leading Icon Selected",
    checked: true,
    icon: leadingIcon
  },
  render: (args: ChipStoryProps) => <Chip {...args} onChange={() => {}} />
}`,...(q=(O=h.parameters)==null?void 0:O.docs)==null?void 0:q.source}}};const ee=["Default","Unselected","Selected","ErrorState","ErrorSelected","ShortLabel","ShortLabelSelected","Removable","WithLeadingIcon","WithLeadingIconSelected"];export{n as Default,t as ErrorSelected,c as ErrorState,l as Removable,o as Selected,d as ShortLabel,i as ShortLabelSelected,a as Unselected,p as WithLeadingIcon,h as WithLeadingIconSelected,ee as __namedExportsOrder,$ as default};
