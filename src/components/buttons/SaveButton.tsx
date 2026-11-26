export default function SaveButton(props: any) {
  return (
    <button className="btn-save" onClick={props.onClick} type="button">
      {props.label ? props.label : 'Save'}
    </button>
  );
}
