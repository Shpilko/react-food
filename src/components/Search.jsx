import { useState } from 'react';

function Search({ cb = Function.prototype }) {
    const [value, setvalue] = useState('');

    const handleKey = (e) => {
        if (e.key === 'Enter') {
            handleSubmit();
        }
    }

    const handleSubmit = () => {
        cb(value);
    }

    return <div className="row">
        <div className="input-field col s12">
            <input type="search"
                id='searc-field'
                placeholder='search'
                onKeyDown={handleKey}
                onChange={(e) => setvalue(e.target.value)}
                value={value}
            />
            <button
                className='btn'
                style={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                }}
                onClick={handleSubmit}
            >
                Search
            </button>
        </div>
    </div>

}

export { Search };