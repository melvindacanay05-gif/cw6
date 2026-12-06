
import React, { Component } from "react";
import { DropdownButton, MenuItem } from "react-bootstrap";

class FilteredList extends Component {
    constructor(props) {
        super(props);

        this.state = {
            search: "",
            type: "All"
        };
    }

    onSearch = (event) => {
        this.setState({
            search: event.target.value.trim().toLowerCase()
        });
    };

    onFilter = (eventKey) => {
        this.setState({ type: eventKey });
    };

    filterItem = (item) => {
        const matchesSearch = item.name
            .toLowerCase()
            .includes(this.state.search);

        const matchesType =
            this.state.type === "All" ||
            item.type.toLowerCase() === this.state.type.toLowerCase();

        return matchesSearch && matchesType;
    };

    render() {
        const filteredItems = this.props.items.filter(this.filterItem);

        return (
            <div className="filtered-list">
                <h2>Produce Filter</h2>

                <input
                    className="search-input"
                    type="text"
                    placeholder="Search produce..."
                    value={this.state.search}
                    onChange={this.onSearch}
                />

                <select
                    value={this.state.type}
                    onChange={(event) => this.onFilter(event.target.value)}
                >
                    <option value="All">All</option>
                    <option value="Fruit">Fruit</option>
                    <option value="Vegetable">Vegetable</option>
                </select>

                <ul className="produce-list">
                    {filteredItems.map((item) => (
                        <li key={item.name}>
                            <span>{item.name}</span>
                            {/* <span className="produce-type">{item.type}</span> */}
                        </li>
                    ))}
                </ul>

                {filteredItems.length === 0 && (
                    <p>No matching produce found.</p>
                )}
            </div>
        );
    }
}

export default FilteredList;