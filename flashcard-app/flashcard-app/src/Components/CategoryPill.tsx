
interface props {
  category: string;
}


function CategoryPill(props: props) {
  return (
    <div className="category-pill">
      {props.category}
    </div>
  );
}

export default CategoryPill;