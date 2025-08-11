import React, {JSX, useState} from 'react';

const FormPage: React.FC = () => {
    const [inputCount, setInputCount] = useState<number | ''>(0);
    const [textareaCount, setTextareaCount] = useState<number | ''>(0);
    const [checkboxCount, setCheckboxCount] = useState<number | ''>(0);
    const [formElements, setFormElements] = useState<JSX.Element[]>([]);

    const buildForm = () => {
        const elements = [];

        for (let i = 0; i < inputCount; i++) {
            elements.push(<input key={`input-${i}`} type="text" placeholder="Input" />);
        }
        for (let i = 0; i < textareaCount; i++) {
            elements.push(<textarea key={`textarea-${i}`} placeholder="Textarea" />);
        }
        for (let i = 0; i < checkboxCount; i++) {
            elements.push(
                <div key={`checkbox-${i}`}>
                    <input type="checkbox" /> Checkbox {i + 1}
                </div>
            );
        }

        setFormElements(elements);
        setInputCount(0);
        setTextareaCount(0);
        setCheckboxCount(0);
    };

    return (
        <div>
            <h2>Build Your Form</h2>
            <div>
                <label>
                    Inputs:
                    <input
                        type="number"
                        min="0"
                        value={inputCount}
                        onChange={(e) => setInputCount(e.target.value === '' ? '' : Number(e.target.value))}
                    />
                </label>
            </div>
            <div>
                <label>
                    Textareas:
                    <input
                        type="number"
                        min="0"
                        value={textareaCount}
                        onChange={(e) => setTextareaCount(e.target.value === '' ? '' : Number(e.target.value))}
                    />
                </label>
            </div>
            <div>
                <label>
                    Checkboxes:
                    <input
                        type="number"
                        min="0"
                        value={checkboxCount}
                        onChange={(e) => setCheckboxCount(e.target.value === '' ? '' : Number(e.target.value))}
                    />
                </label>
            </div>
            <button onClick={buildForm}>Build</button>
            <div>{formElements}</div>
        </div>
    );
};


export default FormPage;