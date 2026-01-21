

interface props {
    onChange: (event: React.ChangeEvent<HTMLSelectElement>) => void;
    flashcardSelect: any[];
}

export default function Select(props: props) {
    return (
        <select className="select-input" name="category" id="category" onChange={props.onChange}>
              <option value="">All Categories</option>
              {props.flashcardSelect.map((flashcard: any) => (
                <option key={flashcard.category} value={flashcard.category}>{flashcard.category} ({flashcard.count})</option>
              ))}
            </select>
    )
 }
